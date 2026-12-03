const KINEMATIKA = {
  nosaukums: "Kinemātika",
  dalas: [
    {
      nosaukums: "1. Kustība un ātrums",
      slaidi: [
        { virsraksts: "Kas ir mehāniskā kustība?", teksts: [
          "Ķermenis – objekts, kura kustību pētām.",
          "Atskaites sistēma – ķermenis, pret kuru mēra stāvokli, ar koordinātu asi un pulksteni.",
          "Trajektorija – līnija, pa kuru ķermenis pārvietojas." ] },
        { virsraksts: "Ceļš un pārvietojums", teksts: [
          "Ceļš (s) – trajektorijas garums. Skalārs, vienmēr ≥ 0.",
          "Pārvietojums (Δr) – vektors no sākuma uz beigu punktu. Var būt 0.",
          "Piemērs: skrējējs apskrien 400 m apli: ceļš = 400 m, pārvietojums = 0 m." ] },
        { virsraksts: "Ātrums", teksts: [
          "v = s / t",
          "m/s → km/h: reizina ar 3,6 (10 m/s = 36 km/h).",
          "km/h → m/s: dala ar 3,6 (72 km/h = 20 m/s)." ] },
      ],
      uzdevums: {
        teksts: "Auto brauc ar 90 km/h. a) Cik tas ir m/s? b) Cik tālu auto nobrauks 10 s laikā?",
        atbilde: "a) 90 : 3,6 = 25 m/s. b) s = v · t = 25 · 10 = 250 m." },
      tests: [
        { j: "Velosipēdists brauc ar 5 m/s. Cik tas ir km/h?", variants: ["5", "18", "50"], pareizs: 1 },
        { j: "Cik ilgi jābrauc ar 20 m/s, lai nobrauktu 300 m?", variants: ["10 s", "15 s", "20 s"], pareizs: 1 },
        { j: "Kad ceļš nav 0, bet pārvietojums ir 0?", variants: ["Kad ķermenis atgriežas sākumpunktā", "Kad ķermenis kustas taisni", "Kad ķermenis stāv"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "2. Paātrinājums",
      slaidi: [
        { virsraksts: "Kas ir paātrinājums?", teksts: [
          "a = (v − v₀) / t",
          "Parāda, par cik m/s ātrums mainās katrā sekundē. Mērvienība: m/s².",
          "a = 2 m/s² → ik sekundi ātrums pieaug par 2 m/s." ] },
        { virsraksts: "Ātrums paātrinātā kustībā", teksts: [
          "v = v₀ + a·t",
          "v(t) grafiks ir taisne: ātrums aug vienmērīgi, jo a ir nemainīgs." ] },
        { virsraksts: "Ceļš paātrinātā kustībā", teksts: [
          "No miera (v₀ = 0): s = a·t² / 2",
          "Ar sākumātrumu: s = v₀·t + a·t² / 2",
          "Divreiz ilgāk → četras reizes tālāk (ceļš aug ar t²)." ] },
      ],
      uzdevums: {
        teksts: "Auto sāk kustību no miera ar a = 3 m/s². a) Kāds ir ātrums pēc 5 s? b) Cik tālu auto nobrauc šajā laikā?",
        atbilde: "a) v = a · t = 3 · 5 = 15 m/s. b) s = a·t² / 2 = 3 · 25 / 2 = 37,5 m." },
      tests: [
        { j: "Ātrums pieaug no 0 līdz 20 m/s 4 s laikā. Cik liels ir a?", variants: ["4 m/s²", "5 m/s²", "20 m/s²"], pareizs: 1 },
        { j: "Ķermenis kustas no miera ar a = 2 m/s² 6 s. Cik liels ir ātrums?", variants: ["8 m/s", "12 m/s", "24 m/s"], pareizs: 1 },
        { j: "Cik tālu tas nobrauc šajos 6 s?", variants: ["12 m", "36 m", "72 m"], pareizs: 1 },
      ],
    },
    {
      nosaukums: "3. Brīvā krišana un grafiki",
      slaidi: [
        { virsraksts: "Brīvā krišana", teksts: [
          "g ≈ 9,8 m/s² – brīvās krišanas paātrinājums.",
          "Krišana tikai gravitācijas ietekmē, bez gaisa pretestības.",
          "Visi ķermeņi krīt vienādi – smags un viegls." ] },
        { virsraksts: "Brīvās krišanas formulas", teksts: [
          "v = g·t",
          "h = g·t² / 2",
          "Pēc 1 s: v = 9,8 m/s, h = 4,9 m. Pēc 2 s: v = 19,6 m/s, h = 19,6 m. Pēc 3 s: v = 29,4 m/s, h = 44,1 m." ] },
        { virsraksts: "Kustības grafiki", teksts: [
          "s(t) – parabola, v(t) – slīpa taisne, a(t) – horizontāla taisne.",
          "Slīpums v(t) grafikā = a.",
          "Laukums zem v(t) = ceļš." ] },
      ],
      uzdevums: {
        teksts: "Akmens krīt brīvi 3 s (g = 9,8 m/s²). a) Kāds ir ātrums pirms nokrišanas? b) No kāda augstuma tas krita?",
        atbilde: "a) v = g · t = 9,8 · 3 = 29,4 m/s. b) h = g·t² / 2 = 9,8 · 9 / 2 = 44,1 m." },
      tests: [
        { j: "Cik liels ir ātrums pēc 2 s brīvas krišanas (g = 9,8 m/s²)?", variants: ["9,8 m/s", "19,6 m/s", "29,4 m/s"], pareizs: 1 },
        { j: "Cik augstu ķermenis nokrīt 1 s laikā?", variants: ["4,9 m", "9,8 m", "2,45 m"], pareizs: 0 },
        { j: "Kāds izskatās v(t) grafiks brīvai krišanai no miera?", variants: ["Parabola", "Slīpa taisne no sākumpunkta", "Horizontāla taisne"], pareizs: 1 },
      ],
    },
  ],
};
