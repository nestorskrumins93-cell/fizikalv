const VILNI = {
  nosaukums: "Viļņi un skaņa",
  dalas: [
    {
      nosaukums: "1. Mehāniskās svārstības",
      slaidi: [
        { virsraksts: "Kas ir svārstības?", teksts: [
          "T = 1 / f (periods = 1 / frekvence).",
          "Periods T – viena svārstība, sekundes (s). Frekvence f – svārstības sekundē, herci (Hz).",
          "Amplitūda – lielākā novirze no līdzsvara." ] },
        { virsraksts: "Svārsti", teksts: [
          "Atsperes svārsts: T = 2π√(m/k). Lielāka masa → lēnāk.",
          "Matemātiskais svārsts: T = 2π√(l/g). Atkarīgs no garuma, ne no masas.",
          "Mazām novirzēm periods nav atkarīgs no amplitūdas." ] },
        { virsraksts: "Svārstību grafiks", teksts: [
          "x(t) grafiks ir viļņveida līkne.",
          "Augstākais punkts – amplitūda.",
          "Pilns cikls – viens periods." ] },
      ],
      uzdevums: {
        teksts: "Svārsts veic 30 svārstības 60 s laikā. a) Cik liels ir periods? b) Cik liela ir frekvence?",
        atbilde: "a) T = t / n = 60 / 30 = 2 s. b) f = 1 / T = 1 / 2 = 0,5 Hz." },
      tests: [
        { j: "Frekvence ir 5 Hz. Cik liels ir periods?", variants: ["5 s", "0,2 s", "25 s"], pareizs: 1 },
        { j: "Kādā vienībā mēra frekvenci?", variants: ["Hercos (Hz)", "Sekundēs (s)", "Metros (m)"], pareizs: 0 },
        { j: "No kā nav atkarīgs matemātiskā svārsta periods?", variants: ["No masas", "No garuma", "No g"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "2. Mehāniskie viļņi",
      slaidi: [
        { virsraksts: "Kas ir vilnis?", teksts: [
          "v = λ·f (ātrums = viļņa garums · frekvence).",
          "λ – viļņa garums (m), f – frekvence (Hz), v – viļņa ātrums (m/s).",
          "Vilnis pārnes enerģiju, nevis vielu." ] },
        { virsraksts: "Šķērsvilnis un garenvilnis", teksts: [
          "Šķērsvilnis: daļiņas svārstās perpendikulāri viļņa virzienam (vilnis uz virves).",
          "Garenvilnis: daļiņas svārstās viļņa virzienā (skaņa gaisā).",
          "Gāzēs izplatās tikai garenviļņi." ] },
        { virsraksts: "Viļņu īpašības", teksts: [
          "Atstarošanās: vilnis atgriežas, atduroties pret šķērsli (atbalss).",
          "Laušana: vilnis maina virzienu, pārejot citā vidē.",
          "Interference: viļņi saskaitās, pastiprina vai vājina viens otru." ] },
      ],
      uzdevums: {
        teksts: "Viļņa frekvence ir 2 Hz, viļņa garums 3 m. a) Cik liels ir viļņa ātrums? b) Cik ilgā laikā vilnis nonāk 30 m attālumā?",
        atbilde: "a) v = λ·f = 3 · 2 = 6 m/s. b) t = s / v = 30 / 6 = 5 s." },
      tests: [
        { j: "Viļņa garums ir 0,5 m, frekvence 10 Hz. Cik liels ir ātrums?", variants: ["20 m/s", "5 m/s", "0,05 m/s"], pareizs: 1 },
        { j: "Kāds vilnis ir skaņa gaisā?", variants: ["Garenvilnis", "Šķērsvilnis", "Elektromagnētisks vilnis"], pareizs: 0 },
        { j: "Ko pārnes vilnis?", variants: ["Enerģiju", "Vielu", "Abus"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "3. Skaņa",
      slaidi: [
        { virsraksts: "Kas ir skaņa?", teksts: [
          "Skaņas ātrums gaisā ir apmēram 340 m/s.",
          "Skaņa ir garenvilnis gaisā. Cietās vielās un šķidrumos tā izplatās ātrāk.",
          "Vakuumā skaņa neizplatās." ] },
        { virsraksts: "Skaņas īpašības", teksts: [
          "Augstums: atkarīgs no frekvences, lielāka f – augstāks tonis.",
          "Skaļums: atkarīgs no amplitūdas, lielāka amplitūda – skaļāk.",
          "Tembrs: ļauj atšķirt dažādus instrumentus un balsis." ] },
        { virsraksts: "Dzirdamais diapazons", teksts: [
          "Cilvēka dzirdamā skaņa: 20 Hz – 20 kHz.",
          "Infraskaņa – zem 20 Hz. Ultraskaņa – virs 20 kHz.",
          "Ultraskaņu izmanto medicīnā un sonārā." ] },
      ],
      uzdevums: {
        teksts: "Zibens uzliesmo, un pērkons atskan pēc 3 s (v = 340 m/s). a) Cik tālu ir zibens? b) Cik ilgi skaņa nonāktu 1700 m attālumā?",
        atbilde: "a) s = v · t = 340 · 3 = 1020 m. b) t = s / v = 1700 / 340 = 5 s." },
      tests: [
        { j: "Cik tālu skaņa nonāk 2 s laikā (v = 340 m/s)?", variants: ["170 m", "680 m", "1360 m"], pareizs: 1 },
        { j: "Kas nosaka skaņas augstumu?", variants: ["Frekvence", "Amplitūda", "Tembrs"], pareizs: 0 },
        { j: "Vai skaņa izplatās vakuumā?", variants: ["Jā", "Nē", "Tikai ultraskaņa"], pareizs: 1 },
      ],
    },
  ],
};
