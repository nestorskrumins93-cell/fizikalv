const ELEKTRIBA = {
  nosaukums: "Elektrība (Oma likums)",
  dalas: [
    {
      nosaukums: "1. Strāva un spriegums",
      slaidi: [
        { virsraksts: "Elektriskā strāva", teksts: [
          "I = q / t",
          "I – ampērs (A), q – kulons (C), t – sekunde (s).",
          "1 A = 1 C katrā sekundē." ] },
        { virsraksts: "Spriegums un mērinstrumenti", teksts: [
          "Ampērmetrs mēra strāvu (A) un tiek slēgts virknē.",
          "Voltmetrs mēra spriegumu (V) un tiek slēgts paralēli.",
          "Spriegums (U) rada strāvu. Avots, piemēram, baterija, uztur spriegumu." ] },
        { virsraksts: "Elektriskā ķēde", teksts: [
          "Avots: baterija vai akumulators dod spriegumu.",
          "Patērētājs: spuldze vai rezistors izmanto enerģiju.",
          "Slēdzis un vadi aizver ķēdi, lai plūstu strāva." ] },
      ],
      uzdevums: {
        teksts: "Vadā 20 s laikā cauri iziet lādiņš 60 C. a) Cik liela ir strāva? b) Cik lādiņa iziet 5 s laikā?",
        atbilde: "a) I = q / t = 60 / 20 = 3 A. b) q = I · t = 3 · 5 = 15 C." },
      tests: [
        { j: "Kā slēdz ampērmetru ķēdē?", variants: ["Virknē", "Paralēli", "Nav svarīgi"], pareizs: 0 },
        { j: "Cik liela ir strāva, ja 10 s laikā iziet 50 C?", variants: ["5 A", "500 A", "0,2 A"], pareizs: 0 },
        { j: "Kādā vienībā mēra spriegumu?", variants: ["Voltos (V)", "Ampēros (A)", "Omos (Ω)"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "2. Oma likums",
      slaidi: [
        { virsraksts: "Pretestība", teksts: [
          "R – pretestība, mērvienība omi (Ω).",
          "Garāks vads → lielāka R. Resnāks vads → mazāka R.",
          "R atkarīga arī no materiāla." ] },
        { virsraksts: "Oma likums", teksts: [
          "I = U / R",
          "Trīs formas: I = U / R, U = I · R, R = U / I." ] },
        { virsraksts: "Ko rāda grafiks?", teksts: [
          "I(U) grafiks ir taisne: I ~ U.",
          "Spriegums ×2 → strāva ×2.",
          "Pretestība ×2 → strāva ÷2." ] },
      ],
      uzdevums: {
        teksts: "Spuldzes pretestība ir 40 Ω, tā pieslēgta 12 V avotam. a) Cik liela ir strāva? b) Kāds spriegums vajadzīgs strāvai 0,6 A?",
        atbilde: "a) I = U / R = 12 / 40 = 0,3 A. b) U = I · R = 0,6 · 40 = 24 V." },
      tests: [
        { j: "U = 10 V, R = 5 Ω. Cik liela ir strāva?", variants: ["50 A", "2 A", "0,5 A"], pareizs: 1 },
        { j: "Caur rezistoru plūst 3 A pie 12 V. Cik liela ir pretestība?", variants: ["4 Ω", "36 Ω", "0,25 Ω"], pareizs: 0 },
        { j: "Spriegumu palielina 2 reizes, R nemainās. Kā mainās strāva?", variants: ["Palielinās 2 reizes", "Samazinās 2 reizes", "Nemainās"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "3. Slēgumi un jauda",
      slaidi: [
        { virsraksts: "Virknes slēgums", teksts: [
          "R = R₁ + R₂ (pretestības saskaitās).",
          "Strāva visur vienāda: I = I₁ = I₂. Spriegumi saskaitās: U = U₁ + U₂.",
          "Ja viena spuldze izdziest, izslēdzas visa ķēde." ] },
        { virsraksts: "Paralēlais slēgums", teksts: [
          "1/R = 1/R₁ + 1/R₂ (kopējā pretestība ir mazāka).",
          "Spriegums vienāds: U = U₁ = U₂. Strāvas saskaitās: I = I₁ + I₂.",
          "Ja viena spuldze izdziest, otra spīd tālāk." ] },
        { virsraksts: "Elektriskā jauda", teksts: [
          "P = U·I",
          "P – vati (W). Piemērs: 230 V un 0,5 A → P = 115 W.",
          "Enerģija: W = P·t." ] },
      ],
      uzdevums: {
        teksts: "Divi rezistori 10 Ω un 20 Ω slēgti virknē pie 12 V. a) Cik liela ir kopējā pretestība? b) Cik liela ir strāva?",
        atbilde: "a) R = R₁ + R₂ = 10 + 20 = 30 Ω. b) I = U / R = 12 / 30 = 0,4 A." },
      tests: [
        { j: "Divi 6 Ω rezistori slēgti virknē. Cik liela ir kopējā pretestība?", variants: ["3 Ω", "12 Ω", "36 Ω"], pareizs: 1 },
        { j: "Kādā slēgumā strāva visos elementos ir vienāda?", variants: ["Virknes slēgumā", "Paralēlajā slēgumā", "Nevienā"], pareizs: 0 },
        { j: "Cik liela ir jauda, ja U = 12 V un I = 2 A?", variants: ["6 W", "14 W", "24 W"], pareizs: 2 },
      ],
    },
  ],
};
