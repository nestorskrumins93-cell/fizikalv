const OPTIKA = {
  nosaukums: "Optika",
  dalas: [
    {
      nosaukums: "1. Gaisma un atstarošanās",
      slaidi: [
        { virsraksts: "Kas ir gaisma?", teksts: [
          "Gaismas ātrums vakuumā: c ≈ 300 000 km/s.",
          "Gaisma ir elektromagnētiskais vilnis. Homogēnā vidē tā izplatās taisni.",
          "Ātrāk par gaismu nekas nekustas." ] },
        { virsraksts: "Ēnas un aptumsumi", teksts: [
          "Ēna – apgabals, kurā gaisma nenonāk, jo to aizsedz necaurspīdīgs ķermenis.",
          "Saules aptumsums: Mēness nonāk starp Sauli un Zemi un met uz Zemi ēnu.",
          "Mēness aptumsums: Zeme nonāk starp Sauli un Mēnesi, un Mēness nonāk Zemes ēnā." ] },
        { virsraksts: "Atstarošanās likums", teksts: [
          "α = β (krišanas leņķis = atstarošanās leņķis).",
          "Plakanā spogulī attēls ir šķietams un tikpat liels kā priekšmets.",
          "Attēls ir tikpat tālu aiz spoguļa, cik priekšmets ir priekšā." ] },
      ],
      uzdevums: {
        teksts: "Gaismas stars krīt uz plakanu spoguli 35° leņķī pret normāli. a) Cik liels ir atstarošanās leņķis? b) Cik liels ir leņķis starp krītošo un atstaroto staru?",
        atbilde: "a) β = α = 35°. b) α + β = 35° + 35° = 70°." },
      tests: [
        { j: "Cik liels ir gaismas ātrums vakuumā?", variants: ["Apmēram 300 km/s", "Apmēram 300 000 km/s", "Apmēram 340 m/s"], pareizs: 1 },
        { j: "Cilvēks stāv 2 m no plakana spoguļa. Cik tālu no viņa ir attēls?", variants: ["2 m", "4 m", "1 m"], pareizs: 1 },
        { j: "Krišanas leņķis ir 40°. Cik liels ir atstarošanās leņķis?", variants: ["20°", "40°", "80°"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "2. Gaismas laušana",
      slaidi: [
        { virsraksts: "Kas ir laušana?", teksts: [
          "Gaisma maina virzienu, pārejot no vienas vides citā, jo gaismas ātrums vidēs ir atšķirīgs.",
          "Piemērs: karotīte glāzē ar ūdeni izskatās salauzta.",
          "Blīvākā vidē (n lielāks) stars noliecas tuvāk normālei." ] },
        { virsraksts: "Laušanas koeficients", teksts: [
          "n = c / v (gaismas ātrums vakuumā / vidē).",
          "Gaiss 1,0; ūdens 1,33; stikls 1,5; dimants 2,4.",
          "n ir bezizmēra lielums, vienmēr n ≥ 1." ] },
        { virsraksts: "Pilnīgā iekšējā atstarošanās", teksts: [
          "Notiek, kad gaisma pāriet no blīvākas vides retākā un krišanas leņķis ir lielāks par robežleņķi.",
          "Pielietojums: optiskā šķiedra, gaisma atstarojas no sienām un nonāk galā.",
          "Izmanto interneta kabeļos un medicīnas endoskopos." ] },
      ],
      uzdevums: {
        teksts: "Dimanta laušanas koeficients ir n = 2,4, stikla n = 1,5 (c = 300 000 km/s). a) Cik liels ir gaismas ātrums dimantā? b) Cik liels ir gaismas ātrums stiklā?",
        atbilde: "a) v = c / n = 300 000 / 2,4 = 125 000 km/s. b) v = c / n = 300 000 / 1,5 = 200 000 km/s." },
      tests: [
        { j: "Gaismas ātrums vidē ir 150 000 km/s. Cik liels ir n?", variants: ["0,5", "2", "150 000"], pareizs: 1 },
        { j: "Gaisma pāriet no gaisa stiklā. Kā tā noliecas?", variants: ["Tuvāk normālei", "Tālāk no normāles", "Nenoliecas"], pareizs: 0 },
        { j: "Kur izmanto pilnīgo iekšējo atstarošanos?", variants: ["Plakanajos spoguļos", "Optiskajā šķiedrā", "Ēnu veidošanā"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "3. Lēcas",
      slaidi: [
        { virsraksts: "Lēcu veidi", teksts: [
          "Savācējlēca: biezāka vidū, savāc paralēlus starus fokusā, dod reālus un šķietamus attēlus.",
          "Izkliedētājlēca: plānāka vidū, izkliedē starus, dod šķietamus samazinātus attēlus.",
          "Fokuss F – punkts, kur savācas paralēli stari. Fokusa attālums: F." ] },
        { virsraksts: "Lēcas formula", teksts: [
          "1/F = 1/d + 1/f (plānai lēcai).",
          "F – fokusa attālums, d – attālums līdz priekšmetam, f – attālums līdz attēlam.",
          "Visi mērījumi metros (m)." ] },
        { virsraksts: "Optiskā jauda", teksts: [
          "D = 1 / F, mērvienība dioptrija (dptr).",
          "F = 0,5 m → D = 2 dptr. Savācējlēcai D > 0, izkliedētājlēcai D < 0.",
          "Brilles koriģē tuvredzību vai tālredzību." ] },
      ],
      uzdevums: {
        teksts: "Savācējlēcas fokusa attālums ir F = 0,2 m. Priekšmets atrodas 0,3 m no lēcas. a) Cik liela ir lēcas optiskā jauda? b) Cik tālu no lēcas atrodas attēls?",
        atbilde: "a) D = 1 / F = 1 / 0,2 = 5 dptr. b) 1/f = 1/0,2 − 1/0,3 = 5 − 3,33 = 1,67, tātad f = 0,6 m." },
      tests: [
        { j: "Lēcas fokusa attālums ir 0,5 m. Cik liela ir optiskā jauda?", variants: ["0,5 dptr", "2 dptr", "5 dptr"], pareizs: 1 },
        { j: "Kur savācējlēca savāc paralēlus starus?", variants: ["Fokusā", "Bezgalībā", "Uz lēcas virsmas"], pareizs: 0 },
        { j: "F = 10 cm, priekšmets 20 cm no lēcas. Cik tālu ir attēls?", variants: ["10 cm", "20 cm", "30 cm"], pareizs: 1 },
      ],
    },
  ],
};
