/* ===== nodarbibas-ielade.js: nodarbību soļu ielāde no Supabase ===== */
/* Šis fails jāielādē PĒC Supabase bibliotēkas un PIRMS 08-app.js.
   Pieņem, ka globāli ir izveidots klients: const supabase = window.supabase.createClient(URL, ANON_ATSLEGA); */
(function () {
  const klients = () => window.supabaseKlients || window.supabase_klients || (typeof supabase !== "undefined" ? supabase : null);

  /* atgriež { soli: [...], slegti: [...] } vienai tēmai
     soli   — soļi ar saturu, ko serveris ļāva nolasīt (bezmaksas vai lietotājam ir premium)
     slegti — soļi, kuru saturu serveris neatdeva (rādām ar slēdzeni) */
  async function ieladetNodarbibu(temaId) {
    const db = klients();
    if (!db) throw new Error("Supabase klients nav izveidots");

    /* 1) saraksts bez satura — pieejams visiem */
    const sar = await db.from("nodarbibu_saraksts").select("solis, nosaukums, bezmaksas").eq("tema_id", temaId).order("solis");
    if (sar.error) throw sar.error;

    /* 2) saturs — serveris pats atlasa tikai to, ko drīkst (RLS politika) */
    const sat = await db.from("nodarbibas").select("solis, nosaukums, saturs, bezmaksas").eq("tema_id", temaId).order("solis");
    if (sat.error) throw sat.error;

    const atvertie = new Set(sat.data.map(r => r.solis));
    const slegti = sar.data.filter(r => !atvertie.has(r.solis));
    return { soli: sat.data, slegti };
  }

  /* vai konkrētais solis ir slēgts */
  const irSlegts = (rezultats, solis) => rezultats.slegti.some(r => r.solis === solis);

  /* "Abonē, lai atvērtu" ekrāns slēgtam solim */
  function slegtaSoliaHtml(nosaukums) {
    return '<div class="card center"><div class="icon-lg">🔒</div><h3>' + String(nosaukums).replace(/[<>&]/g, "") +
      '</h3><p class="muted">Šis solis ir pieejams ar abonementu.</p>' +
      '<a class="btn primary" href="#/abonements">Abonēt</a> <a class="btn" href="#/pieteikties">Pieteikties</a></div>';
  }

  window.FZNodarbibas = { ieladetNodarbibu, irSlegts, slegtaSoliaHtml };
})();
