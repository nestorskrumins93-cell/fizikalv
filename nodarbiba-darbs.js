const DARBS = {
  nosaukums: "Darbs, enerģija, jauda",
  dalas: [
    {
      nosaukums: "1. Mehāniskais darbs",
      slaidi: [
        { virsraksts: "Kas ir darbs?", teksts: [
          "A = F·s (darbs = spēks · ceļš).",
          "A – džouls (J), F – ņūtons (N), s – metrs (m).",
          "1 J = 1 N·m." ] },
        { virsraksts: "Kad darbs tiek veikts?", teksts: [
          "Darbs ir: spēks pārvieto ķermeni spēka virzienā (kaste tiek stumta pa grīdu).",
          "Darba nav: ķermenis nepārvietojas, kaut gan spēks darbojas (smagas somas turēšana mierā).",
          "Ja ķermenis nepārvietojas, darbs A = 0." ] },
        { virsraksts: "Darbs pret smaguma spēku", teksts: [
          "A = m·g·h (darbs, paceļot ķermeni).",
          "Piemērs: m = 5 kg, h = 2 m → A = 5 · 9,8 · 2 = 98 J." ] },
      ],
      uzdevums: {
        teksts: "Kasti stumj ar spēku 40 N pa 6 m ceļu. a) Cik liels darbs veikts? b) Cik liels darbs jāveic, paceļot 10 kg kasti 1,5 m augstumā (g = 9,8 m/s²)?",
        atbilde: "a) A = F · s = 40 · 6 = 240 J. b) A = m·g·h = 10 · 9,8 · 1,5 = 147 J." },
      tests: [
        { j: "Cik liels darbs veikts, ja F = 20 N un s = 5 m?", variants: ["4 J", "25 J", "100 J"], pareizs: 2 },
        { j: "Cik liels darbs veikts, turot somu mierā vienu minūti?", variants: ["0 J", "60 J", "Atkarīgs no masas"], pareizs: 0 },
        { j: "Kādā vienībā mēra darbu?", variants: ["Džoulos (J)", "Ņūtonos (N)", "Vatos (W)"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "2. Mehāniskā enerģija",
      slaidi: [
        { virsraksts: "Kinētiskā enerģija", teksts: [
          "Ek = m·v² / 2 (kustības enerģija).",
          "Jo lielāks ātrums, jo lielāka Ek. Ātrums ×2 → Ek ×4.",
          "Mērvienība: J." ] },
        { virsraksts: "Potenciālā enerģija", teksts: [
          "Ep = m·g·h (augstuma enerģija).",
          "Jo augstāk, jo lielāka Ep. Augstumu h mēra no izvēlēta nulles līmeņa.",
          "Mērvienība: J." ] },
        { virsraksts: "Enerģijas nezūdamība", teksts: [
          "Ek + Ep = const (bez berzes).",
          "Krītot Ep pāriet Ek.",
          "Krišana no 10 m, m = 1 kg: augšā Ep = 98 J, pie zemes Ek = 98 J." ] },
      ],
      uzdevums: {
        teksts: "Ķermenis ar masu 2 kg krīt no 5 m augstuma (g = 9,8 m/s², gaisa pretestību neņem vērā). a) Cik liela ir Ep augšā? b) Kāds ir ātrums pie zemes?",
        atbilde: "a) Ep = m·g·h = 2 · 9,8 · 5 = 98 J. b) Ek = Ep: 2·v²/2 = 98, v² = 98, v ≈ 9,9 m/s." },
      tests: [
        { j: "Cik liela ir Ek ķermenim ar m = 2 kg un v = 3 m/s?", variants: ["6 J", "9 J", "18 J"], pareizs: 1 },
        { j: "Ātrums pieaug 2 reizes. Kā mainās Ek?", variants: ["Pieaug 2 reizes", "Pieaug 4 reizes", "Nemainās"], pareizs: 1 },
        { j: "Cik liela ir Ep 3 kg ķermenim 2 m augstumā (g = 9,8 m/s²)?", variants: ["19,6 J", "58,8 J", "29,4 J"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "3. Jauda un lietderība",
      slaidi: [
        { virsraksts: "Mehāniskā jauda", teksts: [
          "P = A / t (jauda = darbs / laiks).",
          "P – vats (W), A – džouls (J), t – sekunde (s).",
          "1 W = 1 J katrā sekundē." ] },
        { virsraksts: "Jauda un ātrums", teksts: [
          "P = F·v (pie vienmērīgas kustības).",
          "Piemērs: F = 500 N, v = 4 m/s → P = 500 · 4 = 2000 W = 2 kW." ] },
        { virsraksts: "Lietderība", teksts: [
          "η = Ad / Ak (derīgais darbs / kopējais darbs).",
          "η vienmēr ir mazāks par 100 %.",
          "Daļa enerģijas zūd berzes dēļ." ] },
      ],
      uzdevums: {
        teksts: "Celtnis 20 s laikā paceļ 500 kg kravu 6 m augstumā (g = 9,8 m/s²). a) Cik liels darbs veikts? b) Cik liela ir celtņa jauda?",
        atbilde: "a) A = m·g·h = 500 · 9,8 · 6 = 29 400 J. b) P = A / t = 29 400 / 20 = 1470 W." },
      tests: [
        { j: "Darbs 600 J veikts 30 s laikā. Cik liela ir jauda?", variants: ["20 W", "18 000 W", "0,05 W"], pareizs: 0 },
        { j: "Motora derīgais darbs ir 300 J, kopējais 400 J. Cik liela ir lietderība?", variants: ["25 %", "75 %", "133 %"], pareizs: 1 },
        { j: "Cik vatu ir 2 kW?", variants: ["20 W", "200 W", "2000 W"], pareizs: 2 },
      ],
    },
  ],
};
