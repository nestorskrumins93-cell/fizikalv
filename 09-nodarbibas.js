/* ===== 09 fizikas nodarbības: astoņas tēmas no nodarbiba-*.js failiem ===== */
/* Ielādē PĒC nodarbiba-*.js failiem un PIRMS 08-app.js. Katra nodarbības daļa ir viens solis. */
(function () {
  if (typeof FZ === "undefined") { console.error("09: objekts FZ nav ielādēts — pārbaudi skriptu secību"); return; }
  const { esc } = FZ;

  const TEMAS = [
    { dati: KINEMATIKA, id: "kinematika", icon: "🚀", grade: "Kinemātika", desc: "Ātrums, paātrinājums un brīvā krišana." },
    { dati: NEWTONS, id: "newtons", icon: "🍎", grade: "Spēki un Ņūtona likumi", desc: "Inerce, F = m·a, darbība un pretdarbība." },
    { dati: DARBS, id: "darbs", icon: "⚙️", grade: "Darbs, enerģija un jauda", desc: "Mehāniskais darbs, kinētiskā un potenciālā enerģija, jauda." },
    { dati: SILTUMS, id: "siltums", icon: "🔥", grade: "Siltumfizika", desc: "Temperatūra, siltuma daudzums, agregātstāvokļi un termodinamika." },
    { dati: ELEKTRIBA, id: "elektriba", icon: "⚡", grade: "Elektrība", desc: "Strāva, spriegums, Oma likums, virknes un paralēlais slēgums." },
    { dati: VILNI, id: "vilni", icon: "🌊", grade: "Svārstības un viļņi", desc: "Svārstības, mehāniskie viļņi un skaņa." },
    { dati: OPTIKA, id: "optika", icon: "🔍", grade: "Optika", desc: "Atstarošanās, laušana un lēcas." },
    { dati: MAGNETISMS, id: "magnetisms", icon: "🧲", grade: "Elektrība un magnētisms", desc: "Magnētiskais lauks, spēki laukā un elektromagnētiskā indukcija." },
  ];

  /* viena nodarbības daļa -> HTML: slaidi, uzdevums ar atbildi un testa jautājumi */
  function dalaHtml(d) {
    const slaidi = d.slaidi.map(s => '<div class="card"><h3>' + esc(s.virsraksts) + "</h3>" + s.teksts.map(t => "<p>" + esc(t) + "</p>").join("") + "</div>").join("");
    const testi = d.tests.map((q, i) =>
      "<h3>" + (i + 1) + ". " + esc(q.j) + "</h3>" +
      '<div class="opts">' + q.variants.map((v, k) => '<button class="opt" data-pareizi="' + (k === q.pareizs) + '">' + esc(v) + "</button>").join("") + "</div>").join("");
    return "<h2>" + esc(d.nosaukums) + "</h2>" + slaidi +
      '<div class="card"><h3>Uzdevums</h3><p>' + esc(d.uzdevums.teksts) + "</p>" +
      '<button class="btn" data-atbilde>Rādīt atbildi</button><p class="muted" hidden>' + esc(d.uzdevums.atbilde) + "</p></div>" +
      '<div class="card"><h2>Pārbaudi sevi</h2>' + testi + "</div>";
  }

  /* klikšķi: rāda atbildi vai atzīmē testa variantu (katru jautājumu var atbildēt vienu reizi) */
  function piesaistit(r) {
    r.onclick = e => {
      const b = e.target.closest("button");
      if (!b || !r.contains(b)) return;
      if (b.hasAttribute("data-atbilde")) { b.nextElementSibling.hidden = false; b.hidden = true; return; }
      if (!b.classList.contains("opt")) return;
      const rinda = b.parentElement;
      if (rinda.dataset.atbildets) return;
      rinda.dataset.atbildets = "1";
      rinda.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.pareizi === "true") x.classList.add("right"); });
      if (b.dataset.pareizi !== "true") b.classList.add("wrong");
    };
  }

  /* tēmas kļūst par mācību tēmām: viena nodarbības daļa = viens solis */
  TEMAS.forEach((m, i) => {
    FZ.topics.push({
      id: m.id, no: 3 + i, icon: m.icon, title: m.dati.nosaukums, grade: m.grade, desc: m.desc,
      steps: m.dati.dalas.map(d => ({ title: d.nosaukums, render: r => { r.innerHTML = dalaHtml(d); piesaistit(r); } })),
    });
  });

  /* šīs tēmas tagad ir pieejamas, tāpēc tās vairs nerādām sarakstā "Drīzumā" */
  const PIEEJAMAS = ["Mehānika", "Kinemātika", "Dinamika", "Spēki un Ņūtona likumi", "Darbs, enerģija un jauda", "Siltumfizika", "Elektrība un magnētisms", "Optika", "Svārstības un viļņi"];
  if (FZ.comingSoon) FZ.comingSoon = FZ.comingSoon.filter(x => !PIEEJAMAS.includes(x));
})();
