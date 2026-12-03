const SILTUMS = {
  nosaukums: "Siltums un termodinamika",
  dalas: [
    {
      nosaukums: "1. Temperatūra un siltums",
      slaidi: [
        { virsraksts: "Temperatūra", teksts: [
          "T = t + 273 (kelvini = Celsija grādi + 273).",
          "Temperatūra raksturo daļiņu vidējo kustības enerģiju. Mērvienības: °C un K.",
          "Absolūtā nulle: 0 K = −273 °C." ] },
        { virsraksts: "Siltuma pārnese", teksts: [
          "Siltumvadīšana: siltums plūst caur vielu, piemēram, karote karstā tējā.",
          "Konvekcija: siltums pārnesas ar šķidruma vai gaisa plūsmu.",
          "Starojums: siltums pārnesas ar stariem, piemēram, no Saules." ] },
        { virsraksts: "Siltuma daudzums", teksts: [
          "Q = c·m·Δt (siltums temperatūras maiņai).",
          "Q – džouls (J), c – J/(kg·°C), Δt – temperatūras izmaiņa.",
          "Ūdenim c = 4200 J/(kg·°C)." ] },
      ],
      uzdevums: {
        teksts: "2 kg ūdens jāuzsilda no 20 °C līdz 70 °C (c = 4200 J/(kg·°C)). a) Cik siltuma vajag? b) Cik ilgi to dara 2 kW tējkanna (zudumus neņem vērā)?",
        atbilde: "a) Q = c·m·Δt = 4200 · 2 · 50 = 420 000 J. b) t = Q / P = 420 000 / 2000 = 210 s." },
      tests: [
        { j: "Cik kelvinu ir 27 °C?", variants: ["27 K", "246 K", "300 K"], pareizs: 2 },
        { j: "Kā siltums nonāk no Saules līdz Zemei?", variants: ["Ar starojumu", "Ar siltumvadīšanu", "Ar konvekciju"], pareizs: 0 },
        { j: "Cik siltuma vajag 1 kg ūdens sasildīšanai par 10 °C?", variants: ["4200 J", "42 000 J", "420 000 J"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "2. Agregātstāvokļi",
      slaidi: [
        { virsraksts: "Trīs agregātstāvokļi", teksts: [
          "Ciets: daļiņas sakārtotas un tikai svārstās.",
          "Šķidrs: daļiņas kustas, bet paliek tuvu viena otrai.",
          "Gāzveida: daļiņas brīvi lido un aizpilda visu tilpumu." ] },
        { virsraksts: "Fāžu pārejas", teksts: [
          "Ledus kūst pie 0 °C, ūdens vārās pie 100 °C.",
          "Pārejas laikā temperatūra nemainās (grafikā – plato)." ] },
        { virsraksts: "Kausēšana un iztvaikošana", teksts: [
          "Kausēšana: Q = λ·m. Ledum λ = 330 000 J/kg.",
          "Iztvaikošana: Q = L·m. Ūdenim L ≈ 2 300 000 J/kg.",
          "Fāzu pārejas laikā siltums pārrauj daļiņu saites, temperatūra nemainās." ] },
      ],
      uzdevums: {
        teksts: "2 kg ledus 0 °C temperatūrā jāizkausē (λ = 330 000 J/kg). a) Cik siltuma vajag? b) Cik ilgi to dara 2 kW sildītājs?",
        atbilde: "a) Q = λ·m = 330 000 · 2 = 660 000 J. b) t = Q / P = 660 000 / 2000 = 330 s." },
      tests: [
        { j: "Kādā temperatūrā ūdens vārās normālā spiedienā?", variants: ["100 °C", "0 °C", "212 °C"], pareizs: 0 },
        { j: "Kas notiek ar temperatūru, kamēr ledus kūst?", variants: ["Nemainās", "Pieaug", "Samazinās"], pareizs: 0 },
        { j: "Cik siltuma vajag 3 kg ledus izkausēšanai (λ = 330 000 J/kg)?", variants: ["330 000 J", "990 000 J", "110 000 J"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "3. Termodinamikas pamati",
      slaidi: [
        { virsraksts: "Iekšējā enerģija", teksts: [
          "U – daļiņu kustības un mijiedarbības enerģija.",
          "To var mainīt, veicot darbu (berze, saspiešana) vai ar siltuma pārnesi.",
          "Jo augstāka T, jo lielāka U." ] },
        { virsraksts: "Pirmais termodinamikas likums", teksts: [
          "ΔU = Q + A (enerģijas nezūdamība).",
          "Q – ķermenim pievadītais siltums, A – darbs, kas veikts pār ķermeni.",
          "Enerģija netiek zaudēta, tikai pārvērsta." ] },
        { virsraksts: "Siltuma dzinējs", teksts: [
          "η = (Q₁ − Q₂) / Q₁",
          "Q₁ – siltums no sildītāja, Q₂ – siltums dzesētājam. Derīgais darbs A = Q₁ − Q₂.",
          "η nekad nesasniedz 100 %." ] },
      ],
      uzdevums: {
        teksts: "Siltuma dzinējs saņem 500 J no sildītāja un atdod 300 J dzesētājam. a) Cik liels ir derīgais darbs? b) Cik liela ir lietderība?",
        atbilde: "a) A = Q₁ − Q₂ = 500 − 300 = 200 J. b) η = A / Q₁ = 200 / 500 = 0,4 = 40 %." },
      tests: [
        { j: "Gāze saņem 80 J siltuma un 20 J darba. Cik liela ir ΔU?", variants: ["60 J", "100 J", "1600 J"], pareizs: 1 },
        { j: "Kā var palielināt iekšējo enerģiju bez sildīšanas?", variants: ["Veicot darbu, piemēram, saspiežot gāzi", "Atdzesējot", "Nav iespējams"], pareizs: 0 },
        { j: "Dzinējam Q₁ = 1000 J un Q₂ = 700 J. Cik liela ir η?", variants: ["30 %", "70 %", "300 %"], pareizs: 0 },
      ],
    },
  ],
};
