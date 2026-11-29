/* ===== nodarbibu-skats.js: nodarbību soļi no datubāzes + "Abonē, lai atvērtu" ekrāns ===== */
/* Ielādē PĒC Supabase bibliotēkas, 05-sims.js, 06-lesson.js un 07-tutor.js, bet PIRMS 08-app.js.
   Pieņem, ka globāli ir izveidots Supabase klients (const supabase = window.supabase.createClient(...)).
   Soļa formāts, kā tas ir 07b failā: { title, render(r) }, kur render drīkst atgriezt tīrīšanas funkciju. */
(function () {
  if (typeof FZ === "undefined") { console.error("nodarbibu-skats: objekts FZ nav ielādēts — pārbaudi skriptu secību"); return; }

  /* atrod Supabase KLIENTU (nevis CDN bibliotēku: tai ir createClient, bet nav .from) */
  const klients = () => {
    const kandidati = [window.supabaseKlients, typeof supabase !== "undefined" ? supabase : null];
    return kandidati.find(k => k && typeof k.from === "function") || null;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* adreses, uz kurām ved pogas (pielāgo savam maršrutētājam) */
  FZ.abonementaAdrese = FZ.abonementaAdrese || "#/abonements";
  FZ.pieteiksanasAdrese = FZ.pieteiksanasAdrese || "#/pieteikties";

  /* ---------- logrīki (interaktīvie elementi, ko HTML var izsaukt) ---------- */
  /* HTML saturā raksti, piem.:  <div data-widget="sim" data-cfg='{"id":"gaze"}'></div>
     Katrs logrīks ir funkcija (elements, konfigurācija) -> tīrīšanas funkcija (vai nekas). */
  FZ.widgeti = FZ.widgeti || {};
  if (!FZ.widgeti.sim) {
    FZ.widgeti.sim = (el, cfg) => {
      const sim = (FZ.sims || []).find(s => s.id === cfg.id);
      if (!sim) { el.innerHTML = '<p class="no">Simulācija "' + esc(cfg.id) + '" nav atrasta.</p>'; return; }
      return FZ.mountSim(sim, el);
    };
  }

  /* ---------- kešatmiņa ---------- */
  /* Saglabā tikai veiksmīgi saņemtus soļus. Slēgtos soļus nekešo, jo lietotājs var abonēt.
     Pēc iziešanas vai pieteikšanās kešatmiņu iztīra, lai premium saturs nepaliek atmiņā. */
  const kesh = new Map();
  const db0 = klients();
  if (db0 && db0.auth && db0.auth.onAuthStateChange) db0.auth.onAuthStateChange(() => kesh.clear());

  /* ---------- ekrāni ---------- */
  function ielades(r) { r.innerHTML = '<div class="card center"><p class="muted">Ielādē nodarbību…</p></div>'; }

  function kluda(r, atkartot) {
    r.innerHTML = '<div class="card center"><div class="icon-lg">⚠️</div><h3>Neizdevās ielādēt nodarbību</h3>' +
      '<p class="muted">Pārbaudi interneta savienojumu un mēģini vēlreiz.</p><button class="btn primary" id="nod-atkartot">Mēģināt vēlreiz</button></div>';
    const b = r.querySelector("#nod-atkartot"); if (b) b.onclick = atkartot;
  }

  function slegts(r, nosaukums, vaiPieteicies) {
    r.innerHTML = '<div class="card center"><div class="icon-lg">🔒</div><h3>' + esc(nosaukums) + '</h3>' +
      '<p class="muted">' + (vaiPieteicies ? "Šis solis ir pieejams ar abonementu." : "Pieteicies vai reģistrējies. Daļa nodarbību ir pieejama bez maksas, pārējās ar abonementu.") + '</p>' +
      '<div class="row" style="justify-content:center">' +
      '<a class="btn primary" href="' + esc(FZ.abonementaAdrese) + '">Abonē, lai atvērtu</a>' +
      (vaiPieteicies ? "" : '<a class="btn" href="' + esc(FZ.pieteiksanasAdrese) + '">Pieteikties</a>') + '</div></div>';
  }

  /* ---------- soļa saņemšana no servera ---------- */
  async function panemtSoli(temaId, solis) {
    const atslega = temaId + ":" + solis;
    if (kesh.has(atslega)) return { rinda: kesh.get(atslega) };
    const db = klients();
    if (!db) throw new Error("Supabase klients nav izveidots");
    const { data, error } = await db.from("nodarbibas").select("saturs, bezmaksas").eq("tema_id", temaId).eq("solis", solis).maybeSingle();
    if (error) throw error;
    if (!data) { // serveris neatdeva neko -> solis slēgts (vai neeksistē)
      let vaiPieteicies = false;
      try { const s = await db.auth.getSession(); vaiPieteicies = !!(s && s.data && s.data.session); } catch (e) { /* ignorē */ }
      return { rinda: null, vaiPieteicies };
    }
    kesh.set(atslega, data);
    return { rinda: data };
  }

  /* ---------- viena soļa attēlošana ---------- */
  function attelotSoli(r, temaId, solis, nosaukums) {
    let atcelts = false; const tidit = [];
    const gajiens = async () => {
      ielades(r);
      let rez;
      try { rez = await panemtSoli(temaId, solis); } catch (e) { console.error("nodarbibu-skats:", e); if (!atcelts) kluda(r, gajiens); return; }
      if (atcelts) return; // lietotājs jau pārgāja uz citu soli
      if (!rez.rinda) { slegts(r, nosaukums, rez.vaiPieteicies); return; }

      const saturs = rez.rinda.saturs || {};
      r.innerHTML = saturs.html || "";   // saturu raksta tikai īpašnieks (nav lietotāju ievades) -> uzticams
      r.querySelectorAll("[data-widget]").forEach(el => {
        const logriks = FZ.widgeti[el.dataset.widget];
        if (!logriks) { el.innerHTML = '<p class="no">Nezināms elements: ' + esc(el.dataset.widget) + "</p>"; return; }
        let cfg = {}; try { cfg = JSON.parse(el.dataset.cfg || "{}"); } catch (e) { console.error("nodarbibu-skats: nederīgs data-cfg", e); }
        try { const t = logriks(el, cfg, saturs.dati || {}); if (typeof t === "function") tidit.push(t); } catch (e) { console.error("nodarbibu-skats: logrīka kļūda", e); }
      });
    };
    gajiens();
    return () => { atcelts = true; tidit.forEach(f => { try { f(); } catch (e) { /* ignorē */ } }); };
  }

  /* ---------- tēmas reģistrācija ----------
     meta: { id, no, icon, title, grade, desc, soluNosaukumi: ["Gāzes modelis", "Lielumi un konstantes", ...] }
     Soļu nosaukumi nav noslēpums, tāpēc tie ir kodā un izvēlne strādā uzreiz;
     saturs tiek ielādēts tikai tad, kad solis tiek atvērts. */
  FZ.registretTemuNoDB = function (meta) {
    const steps = meta.soluNosaukumi.map((nosaukums, solis) => ({ title: nosaukums, render: r => attelotSoli(r, meta.id, solis, nosaukums) }));
    FZ.topics.push({ id: meta.id, no: meta.no, icon: meta.icon, title: meta.title, grade: meta.grade, desc: meta.desc, steps });
  };
})();
