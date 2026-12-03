const NEWTONS = {
  nosaukums: "Ņūtona likumi",
  dalas: [
    {
      nosaukums: "1. Ņūtona 1. likums",
      slaidi: [
        { virsraksts: "Kas ir inerce?", teksts: [
          "Inerce – spēja saglabāt savu ātrumu.",
          "Autobusam strauji bremzējot, pasažieri nolīkst uz priekšu.",
          "Ātri izvelkot galdautu, trauki paliek vietā." ] },
        { virsraksts: "Pirmais likums", teksts: [
          "ΣF = 0 → v = const",
          "Miers: ja spēku summa ir 0, ķermenis paliek mierā.",
          "Vienmērīga kustība: ātrums nemainās ne pēc lieluma, ne pēc virziena." ] },
        { virsraksts: "Masa un inerce", teksts: [
          "Liela masa – lielāka inerce, grūti iekustināt vai apturēt.",
          "Maza masa – mazāka inerce, viegli mainīt ātrumu.",
          "Masa (m) ir inerces mērs. Mērvienība: kg." ] },
      ],
      uzdevums: {
        teksts: "Raķete tālā kosmosā ar izslēgtiem dzinējiem lido ar 200 m/s. a) Kāds ir tās ātrums pēc 1 stundas? b) Cik tālu tā nolido 10 s laikā?",
        atbilde: "a) ΣF = 0, ātrums nemainās: 200 m/s. b) s = v · t = 200 · 10 = 2000 m." },
      tests: [
        { j: "Grāmata guļ uz galda. Cik liela ir spēku summa uz to?", variants: ["0 N", "10 N", "Atkarīgs no masas"], pareizs: 0 },
        { j: "Kāpēc pasažieri nolīkst uz priekšu, kad autobuss bremzē?", variants: ["Inerces dēļ", "Smaguma spēka dēļ", "Berzes dēļ"], pareizs: 0 },
        { j: "Kuram ķermenim inerce ir lielāka?", variants: ["1 kg", "10 kg", "Vienāda"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "2. Ņūtona 2. likums",
      slaidi: [
        { virsraksts: "Spēks un paātrinājums", teksts: [
          "F = m·a",
          "F – ņūtoni (N), m – kilogrami (kg), a – m/s².",
          "1 N = 1 kg·m/s²." ] },
        { virsraksts: "Ko tas nozīmē?", teksts: [
          "a = F / m",
          "Lielāks spēks → lielāks paātrinājums.",
          "Lielāka masa → mazāks paātrinājums." ] },
        { virsraksts: "Smaguma spēks un svars", teksts: [
          "Smaguma spēks: F = m·g, darbojas uz pašu ķermeni.",
          "Svars: P = m·g (ja ķermenis atrodas mierā), darbojas uz balstu.",
          "Ja m = 10 kg, tad F = 10 · 9,8 = 98 N." ] },
      ],
      uzdevums: {
        teksts: "Ķerra ar masu 20 kg tiek stumta ar spēku 50 N (berzi neņem vērā). a) Cik liels ir paātrinājums? b) Kāds ir ātrums pēc 4 s no miera?",
        atbilde: "a) a = F / m = 50 / 20 = 2,5 m/s². b) v = a · t = 2,5 · 4 = 10 m/s." },
      tests: [
        { j: "Kāds spēks vajadzīgs, lai 5 kg ķermenim piešķirtu a = 3 m/s²?", variants: ["8 N", "15 N", "1,7 N"], pareizs: 1 },
        { j: "Spēks 12 N iedarbojas uz 4 kg ķermeni. Cik liels ir a?", variants: ["3 m/s²", "48 m/s²", "0,33 m/s²"], pareizs: 0 },
        { j: "Cik liels ir 2 kg ķermeņa smaguma spēks (g = 9,8 m/s²)?", variants: ["4,9 N", "19,6 N", "9,8 N"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "3. Ņūtona 3. likums",
      slaidi: [
        { virsraksts: "Darbība un pretdarbība", teksts: [
          "F₁₂ = −F₂₁",
          "Spēki vienmēr rodas pa pāriem, vienādi pēc lieluma un pretēji vērsti.",
          "Tie darbojas uz dažādiem ķermeņiem, tāpēc nekompensē viens otru." ] },
        { virsraksts: "Piemēri", teksts: [
          "Staigāšana: kāja spiež zemi atpakaļ, zeme spiež kāju uz priekšu.",
          "Raķete: gāzes tiek izsviestas lejup, raķete virzās augšup.",
          "Peldēšana: rokas spiež ūdeni atpakaļ, ūdens spiež peldētāju uz priekšu." ] },
        { virsraksts: "Visi trīs likumi", teksts: [
          "1. likums: ΣF = 0 → v = const",
          "2. likums: F = m·a",
          "3. likums: F₁₂ = −F₂₁" ] },
      ],
      uzdevums: {
        teksts: "Slidotājs ar masu 60 kg atgrūžas no sienas ar spēku 120 N. a) Ar kādu spēku siena iedarbojas uz slidotāju? b) Kāds ir slidotāja paātrinājums?",
        atbilde: "a) 3. likums: 120 N. b) a = F / m = 120 / 60 = 2 m/s²." },
      tests: [
        { j: "Zeme pievelk Mēnesi ar spēku F. Ar kādu spēku Mēness pievelk Zemi?", variants: ["Ar tādu pašu F", "Ar mazāku F", "Ar 0"], pareizs: 0 },
        { j: "Sitējs sit bumbu ar 30 N. Ar kādu spēku bumba iedarbojas uz sitēju?", variants: ["30 N", "0 N", "15 N"], pareizs: 0 },
        { j: "Kāpēc darbības un pretdarbības spēki nekompensē viens otru?", variants: ["Tie darbojas uz dažādiem ķermeņiem", "Tie ir dažāda lieluma", "Tie ir ļoti mazi"], pareizs: 0 },
      ],
    },
  ],
};
