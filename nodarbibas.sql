-- =====================================================================
-- FizikaLV: nodarbības ar maksas sienu (Supabase / PostgreSQL)
-- Palaid Supabase panelī: SQL Editor -> New query -> Run.
-- Vispirms izmēģini TESTA projektā, nevis īstajā.
-- =====================================================================

-- ---------- 1) profili: abonementa statuss ----------
-- premium drīkst mainīt TIKAI serveris (Stripe webhook ar service atslēgu).
create table if not exists public.profili (
  id uuid primary key references auth.users on delete cascade,
  premium boolean not null default false,
  stripe_klients text,
  izveidots timestamptz not null default now()
);
alter table public.profili enable row level security;

-- lietotājs drīkst tikai LASĪT savu rindu; nav nevienas INSERT/UPDATE/DELETE politikas,
-- tāpēc ar pārlūku premium nomainīt nav iespējams
drop policy if exists "profili: lasit savu" on public.profili;
create policy "profili: lasit savu" on public.profili
  for select using (auth.uid() = id);

-- automātiski izveido profilu, kad cilvēks reģistrējas
create or replace function public.jauns_lietotajs()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profili (id) values (new.id) on conflict do nothing;
  return new;
end $$;

drop trigger if exists pec_registracijas on auth.users;
create trigger pec_registracijas after insert on auth.users
  for each row execute function public.jauns_lietotajs();

-- ---------- 2) progress: lietotāja saglabātais progress ----------
-- atsevišķa tabula, lai lietotājs varētu rakstīt progresu, bet NE premium
create table if not exists public.progress (
  lietotajs_id uuid primary key references auth.users on delete cascade,
  dati jsonb not null default '{}'::jsonb,
  atjaunots timestamptz not null default now()
);
alter table public.progress enable row level security;

drop policy if exists "progress: lasit savu" on public.progress;
create policy "progress: lasit savu" on public.progress
  for select using (auth.uid() = lietotajs_id);

drop policy if exists "progress: izveidot savu" on public.progress;
create policy "progress: izveidot savu" on public.progress
  for insert with check (auth.uid() = lietotajs_id);

drop policy if exists "progress: mainit savu" on public.progress;
create policy "progress: mainit savu" on public.progress
  for update using (auth.uid() = lietotajs_id) with check (auth.uid() = lietotajs_id);

-- ---------- 3) nodarbibas: saturs ar bezmaksas karogu ----------
-- viena rinda = viens nodarbības solis (tā var atstāt vienu soli bezmaksas kā "garšas paraugu")
create table if not exists public.nodarbibas (
  id bigint generated always as identity primary key,
  tema_id text not null,                 -- piem. 'ideala-gaze'
  solis integer not null,                -- soļa numurs (0, 1, 2 ...)
  nosaukums text not null,               -- soļa virsraksts
  saturs jsonb not null,                 -- teksts, jautājumi, atbildes u.c.
  bezmaksas boolean not null default false,
  unique (tema_id, solis)
);
alter table public.nodarbibas enable row level security;

-- palīgfunkcija: vai pašreizējam lietotājam ir aktīvs abonements?
-- security definer, lai politika varētu nolasīt profili neatkarīgi no lietotāja tiesībām
create or replace function public.ir_premium()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select premium from public.profili where id = auth.uid()), false)
$$;

-- LASĪŠANA: bezmaksas soļi visiem, pārējie tikai ar premium.
-- RAKSTĪŠANAS politiku nav -> saturu var mainīt tikai ar service atslēgu vai Supabase panelī.
drop policy if exists "nodarbibas: bezmaksas vai premium" on public.nodarbibas;
create policy "nodarbibas: bezmaksas vai premium" on public.nodarbibas
  for select using (bezmaksas or public.ir_premium());

-- ---------- 4) saraksts bez satura (lai rādītu slēgtos soļus ar slēdzeni) ----------
-- skatījums darbojas ar īpašnieka tiesībām, tāpēc apiet RLS, bet satur TIKAI nosaukumus
create or replace view public.nodarbibu_saraksts as
  select tema_id, solis, nosaukums, bezmaksas from public.nodarbibas;

revoke all on public.nodarbibu_saraksts from public;
grant select on public.nodarbibu_saraksts to anon, authenticated;

-- ---------- 5) paraugs: kā ierakstīt soli ----------
-- 0. solis bezmaksas (paraugs), pārējie būs maksas. Saturu ieliec saturs laukā kā JSON.
-- insert into public.nodarbibas (tema_id, solis, nosaukums, bezmaksas, saturs) values
--   ('ideala-gaze', 0, 'Gāzes modelis', true,
--    '{"html": "<h2>Gāzes modelis</h2><p>...</p>", "dati": {}}'::jsonb),
--   ('ideala-gaze', 1, 'Lielumi un konstantes', false,
--    '{"html": "<h2>Lielumi un konstantes</h2>...", "dati": {}}'::jsonb);

-- ---------- 6) pārbaude (palaid ar dažādiem lietotājiem) ----------
-- Viesis (nav pieteicies) -> redz tikai bezmaksas rindas:
--   select solis, nosaukums from public.nodarbibas;
-- Pieteicies bez premium -> tas pats.
-- Pēc: update public.profili set premium = true where id = '<lietotāja uuid>';
--   -> redz visas rindas.
-- Mēģinājums apiet no pārlūka konsoles (jābūt noraidītam):
--   await supabase.from('profili').update({ premium: true }).eq('id', '<mans uuid>')
