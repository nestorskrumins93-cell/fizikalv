const MAGNETISMS = {
  nosaukums: "Magnētisms un elektromagnētisms",
  dalas: [
    {
      nosaukums: "1. Magnēti un magnētiskais lauks",
      slaidi: [
        { virsraksts: "Magnēti un poli", teksts: [
          "Katram magnētam ir ziemeļpols (N) un dienvidpols (S). Polus nevar atdalīt: pārlauztam magnētam atkal ir divi poli.",
          "Vienvārdie poli (N un N vai S un S) atgrūžas.",
          "Pretējie poli (N un S) pievelkas." ] },
        { virsraksts: "Magnētiskais lauks", teksts: [
          "Lauka līnijas iet no N uz S un ir slēgtas.",
          "Jo blīvākas līnijas, jo stiprāks lauks.",
          "Zeme ir liels magnēts, kompass rāda uz ziemeļiem." ] },
        { virsraksts: "Strāvas magnētiskais lauks", teksts: [
          "Ērsteda pieredze: vads ar strāvu atgriež kompasa adatu, strāva rada magnētisko lauku.",
          "Elektromagnēts: spole ar serdi. Spēks aug līdz ar strāvu, vijumu skaitu un serdi.",
          "Labās rokas likums: īkšķis – strāvas virziens, pārējie pirksti – lauka līnijas." ] },
      ],
      uzdevums: {
        teksts: "Elektromagnēts: 100 vijumi, strāva 1 A. Lauks ir proporcionāls strāvai un vijumu skaitam. a) Cik reižu pieaug lauks, ja strāva ir 3 A (vijumi nemainās)? b) Cik reižu pieaug lauks, ja vijumi ir 200 un strāva 3 A?",
        atbilde: "a) Strāva ×3 → lauks ×3. b) Vijumi ×2 un strāva ×3 → lauks ×2·3 = ×6." },
      tests: [
        { j: "Kā mijiedarbojas divi ziemeļpoli (N un N)?", variants: ["Pievelkas", "Atgrūžas", "Nemijiedarbojas"], pareizs: 1 },
        { j: "Kā var pastiprināt elektromagnētu?", variants: ["Samazinot strāvu", "Palielinot strāvu vai vijumu skaitu", "Noņemot serdi"], pareizs: 1 },
        { j: "Uz kuru pusi norāda kompasa adata?", variants: ["Uz ziemeļiem", "Uz dienvidiem", "Uz austrumiem"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "2. Spēki magnētiskajā laukā",
      slaidi: [
        { virsraksts: "Magnētiskā indukcija", teksts: [
          "B = F / (I·l) (lauka stiprums, indukcija).",
          "B – tesla (T), F – ņūtons (N), I – ampērs (A), l – vada garums (m)." ] },
        { virsraksts: "Ampēra spēks", teksts: [
          "F = B·I·l, ja vads ir perpendikulārs laukam.",
          "Virzienu nosaka kreisās rokas likums: lauka līnijas ieiet plaukstā, pirksti – strāvas virzienā, īkšķis – spēka virzienā.",
          "Ja vads ir paralēls laukam, F = 0." ] },
        { virsraksts: "Lorenca spēks un motors", teksts: [
          "Lorenca spēks: F = q·v·B. Darbojas uz kustīgu lādiņu laukā, maina virzienu, nevis ātrumu.",
          "Elektromotors: rāmis ar strāvu laukā griežas, elektrisko enerģiju pārvērš mehāniskajā.",
          "Motoru izmanto veļas mašīnās, elektroauto un ventilatoros." ] },
      ],
      uzdevums: {
        teksts: "Vads ar garumu 0,2 m un strāvu 4 A atrodas perpendikulāri laukam B = 0,5 T. a) Cik liels ir spēks uz vadu? b) Cik liela ir indukcija, ja 0,4 m garam vadam ar 3 A spēks ir 0,6 N?",
        atbilde: "a) F = B·I·l = 0,5 · 4 · 0,2 = 0,4 N. b) B = F / (I·l) = 0,6 / (3 · 0,4) = 0,5 T." },
      tests: [
        { j: "B = 2 T, I = 3 A, l = 0,5 m. Cik liels ir spēks?", variants: ["3 N", "6 N", "0,33 N"], pareizs: 0 },
        { j: "Kuru likumu izmanto, lai noteiktu Ampēra spēka virzienu?", variants: ["Labās rokas likumu", "Kreisās rokas likumu", "Lenca likumu"], pareizs: 1 },
        { j: "Kādā vienībā mēra magnētisko indukciju?", variants: ["Teslās (T)", "Vēberos (Wb)", "Ampēros (A)"], pareizs: 0 },
      ],
    },
    {
      nosaukums: "3. Elektromagnētiskā indukcija",
      slaidi: [
        { virsraksts: "Magnētiskā plūsma", teksts: [
          "Φ = B·S (plūsma = indukcija · laukums).",
          "Φ – vēbers (Wb), B – tesla (T), S – laukums (m²).",
          "1 Wb = 1 T·m²." ] },
        { virsraksts: "Indukcijas likums", teksts: [
          "ε = ΔΦ / Δt (inducētais spriegums).",
          "Mainoties plūsmai caur spoli, rodas inducētā strāva. Ātrāka maiņa → lielāks spriegums.",
          "Lenca likums: inducētā strāva pretojas plūsmas izmaiņām." ] },
        { virsraksts: "Transformators un ģenerators", teksts: [
          "Transformators: U₁ / U₂ = N₁ / N₂. Maina maiņspriegumu, darbojas tikai ar maiņstrāvu.",
          "Ģenerators: griež rāmi magnētiskajā laukā un pārvērš mehānisko enerģiju elektriskajā.",
          "Elektrību pārvada ar augstu spriegumu, lai samazinātu zudumus." ] },
      ],
      uzdevums: {
        teksts: "Spoles laukums ir 0,04 m², tā atrodas laukā B = 0,5 T (perpendikulāri). a) Cik liela ir magnētiskā plūsma? b) Cik liels ir inducētais spriegums, ja plūsma samazinās līdz 0 par 0,1 s?",
        atbilde: "a) Φ = B·S = 0,5 · 0,04 = 0,02 Wb. b) ε = ΔΦ / Δt = 0,02 / 0,1 = 0,2 V." },
      tests: [
        { j: "Transformatoram N₁ = 200, N₂ = 50, U₁ = 100 V. Cik liels ir U₂?", variants: ["400 V", "25 V", "50 V"], pareizs: 1 },
        { j: "Ko dara ģenerators?", variants: ["Pārvērš mehānisko enerģiju elektriskajā", "Pārvērš elektrisko enerģiju mehāniskajā", "Rada magnētus"], pareizs: 0 },
        { j: "Ko nosaka Lenca likums?", variants: ["Inducētās strāvas virzienu", "Transformatora jaudu", "Spoguļa atstarošanu"], pareizs: 0 },
      ],
    },
  ],
};
