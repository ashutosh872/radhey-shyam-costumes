export type MainCategory = "classical" | "folk" | "contemporary";

export interface Costume {
  slug: string;
  name: string;
  mainCategory: MainCategory;
  danceForm: string;
  state?: string;
  shortDescription: string;
  description: string;
  fabric: string;
  includes: string[];
  defaultColors: { name: string; hex: string }[];
  accentGradient: string;
  image?: string;
  gallery?: string[];
  featured?: boolean;
}

export const classicalForms = [
  { name: "Kathak", slug: "kathak", subtitle: "Anarkali, Lehenga-Choli & Angarkha" },
  { name: "Bharatanatyam", slug: "bharatanatyam", subtitle: "Traditional Fan, Dhoti & Pyjama Sets" },
  { name: "Kuchipudi", slug: "kuchipudi", subtitle: "Pleated Silk Fan & Temple Border Sets" },
  { name: "Mohiniyattam", slug: "mohiniyattam", subtitle: "Kasavu Ivory & Gold Pleated Costumes" },
  { name: "Odissi", slug: "odissi", subtitle: "Sambalpuri Silk, Kanchula & Fan Sets" },
];

export const folkStates = [
  { state: "Gujarat", dances: ["Garba", "Dandiya Raas"] },
  { state: "Assam", dances: ["Bihu"] },
  { state: "Maharashtra", dances: ["Lavani"] },
  { state: "Punjab", dances: ["Bhangra", "Giddha"] },
  { state: "Rajasthan", dances: ["Ghoomar", "Kalbeliya"] },
  { state: "West Bengal & Odisha", dances: ["Chhau", "Santhali"] },
];

export const costumes: Costume[] = [
  {
    slug: "royal-kathak-anarkali-set",
    name: "Royal Kathak Anarkali & Dupatta Set",
    mainCategory: "classical",
    danceForm: "Kathak",
    shortDescription: "24-kali flared Anarkali with zari gota-patti border and matching churidar.",
    description:
      "Hand-tailored for effortless chakkars (spins), this classic Kathak Anarkali features balanced 24-kali flare, breathable lining, and traditional gota-patti & zari finishing.",
    fabric: "Pure Georgette / Silk Blend with Cotton Lining",
    includes: ["Flared Anarkali Kurta", "Churidar", "Matching Dupatta", "Waist Belt (Patka)"],
    defaultColors: [
      { name: "Royal Maroon", hex: "#6B1D2F" },
      { name: "Emerald Green", hex: "#14532D" },
      { name: "Peacock Blue", hex: "#0F4C5C" },
      { name: "Ivory & Gold", hex: "#E7DFD1" },
    ],
    accentGradient: "from-[#6B1D2F] via-[#8E2940] to-[#C89B3C]",
    image: "/images/real/costume-1.jpeg",
    gallery: ["/images/real/costume-1.jpeg", "/images/real/costume-2.jpeg", "/images/kathak-costume.jpg"],
    featured: true,
  },
  {
    slug: "kathak-lehenga-choli-banarasi",
    name: "Banarasi Brocade Kathak Lehenga Choli",
    mainCategory: "classical",
    danceForm: "Kathak",
    shortDescription: "High-flare Banarasi border lehenga with tailored choli and contrast dupatta.",
    description:
      "Crafted in our family workshop since 1950, this Kathak lehenga-choli offers crisp pleating, secure stage-ready hooks, and lightweight movement.",
    fabric: "Art Silk & Banarasi Brocade",
    includes: ["Flared Lehenga", "Tailored Choli", "Contrast Dupatta"],
    defaultColors: [
      { name: "Crimson & Gold", hex: "#8B1E2B" },
      { name: "Deep Navy", hex: "#1E293B" },
      { name: "Rani Pink", hex: "#9D174D" },
    ],
    accentGradient: "from-[#8B1E2B] via-[#9D174D] to-[#D4A84B]",
    image: "/images/real/costume-2.jpeg",
    gallery: ["/images/real/costume-2.jpeg", "/images/real/costume-3.jpeg", "/images/kathak-costume.jpg"],
    featured: true,
  },
  {
    slug: "bharatanatyam-temple-silk-fan",
    name: "Bharatanatyam Temple Border Fan Costume",
    mainCategory: "classical",
    danceForm: "Bharatanatyam",
    shortDescription: "Classic stitched front-fan costume with crisp pleats and temple zari border.",
    description:
      "Engineered for deep araimandi postures, our stitched Bharatanatyam fan costume opens cleanly with every movement while holding sharp pleats throughout long recitals.",
    fabric: "Kanchipuram Art Silk / Pure Silk Option",
    includes: ["Blouse", "Stitched Fan Pant (Pyjama)", "Thavani (Front Pallu)", "Back Seat Piece"],
    defaultColors: [
      { name: "Temple Red & Gold", hex: "#991B1B" },
      { name: "Mustard & Maroon", hex: "#B45309" },
      { name: "Peacock Teal", hex: "#0F766E" },
    ],
    accentGradient: "from-[#991B1B] via-[#B45309] to-[#D97706]",
    image: "/images/real/costume-4.jpeg",
    gallery: ["/images/real/costume-4.jpeg", "/images/real/costume-5.jpeg", "/images/bharatanatyam-costume.jpg"],
    featured: true,
  },
  {
    slug: "kuchipudi-pleated-dhoti-set",
    name: "Kuchipudi Classical Pleated Costume",
    mainCategory: "classical",
    danceForm: "Kuchipudi",
    shortDescription: "Graceful multi-pleat Kuchipudi costume tailored for brisk footwork and tarangam.",
    description:
      "Custom-stitched with a sleek silhouette, reinforced waist band, and authentic zari borderwork suitable for soloists and academy productions.",
    fabric: "Soft Silk & Zari Border",
    includes: ["Tailored Blouse", "Pleated Dhoti / Fan", "Hip Sash & Pallu"],
    defaultColors: [
      { name: "Coral & Gold", hex: "#C2410C" },
      { name: "Magenta & Green", hex: "#86198F" },
      { name: "Royal Purple", hex: "#581C87" },
    ],
    accentGradient: "from-[#C2410C] via-[#9A3412] to-[#C89B3C]",
    image: "/images/real/costume-6.jpeg",
    gallery: ["/images/real/costume-6.jpeg", "/images/real/costume-7.jpeg", "/images/bharatanatyam-costume.jpg"],
    featured: true,
  },
  {
    slug: "mohiniyattam-kasavu-ivory-gold",
    name: "Mohiniyattam Traditional Kasavu Costume",
    mainCategory: "classical",
    danceForm: "Mohiniyattam",
    shortDescription: "Pure off-white & antique gold kasavu saree-style stitched dance costume.",
    description:
      "Tailored in serene Kerala kasavu tones with neat pre-stitched pleats and a comfortable fitted blouse for fluid swaying movements.",
    fabric: "Kerala Cotton-Silk with Gold Kasavu Zari",
    includes: ["Gold-Bordered Blouse", "Pre-Pleated Kasavu Lower", "Pallu Drape"],
    defaultColors: [
      { name: "Ivory & Antique Gold", hex: "#E7DFD1" },
      { name: "Cream & Copper Gold", hex: "#D6C7B2" },
    ],
    accentGradient: "from-[#D6C7B2] via-[#C89B3C] to-[#8C6D2E]",
    image: "/images/real/costume-8.jpeg",
    gallery: ["/images/real/costume-8.jpeg", "/images/mohiniyattam-costume.jpg"],
    featured: true,
  },
  {
    slug: "odissi-sambalpuri-silk-set",
    name: "Odissi Sambalpuri Temple Silk Costume",
    mainCategory: "classical",
    danceForm: "Odissi",
    shortDescription: "Authentic Odissi stitched saree-dhoti with ikat border and fitted kanchula.",
    description:
      "Inspired by Konark temple sculptures, featuring traditional Odissi pleat drape, waist-accenting kanchula, and vibrant Sambalpuri weave patterns.",
    fabric: "Sambalpuri Silk / Cotton-Silk Blend",
    includes: ["Kanchula (Blouse)", "Stitched Odissi Dhoti", "Nivi / Pallu Drape", "Side Fan"],
    defaultColors: [
      { name: "Vermilion & Black", hex: "#991B1B" },
      { name: "Turmeric & Maroon", hex: "#A16207" },
      { name: "Indigo & Red", hex: "#312E81" },
    ],
    accentGradient: "from-[#A16207] via-[#7C2D12] to-[#312E81]",
    image: "/images/real/costume-9.jpeg",
    gallery: ["/images/real/costume-9.jpeg", "/images/odissi-costume.jpg"],
    featured: true,
  },
  {
    slug: "gujarat-garba-mirror-chaniya-choli",
    name: "Gujarat Garba Mirror-Work Chaniya Choli",
    mainCategory: "folk",
    danceForm: "Garba",
    state: "Gujarat",
    shortDescription: "Vibrant Kutchi-style mirror & kodi embroidery chaniya choli for Garba & Dandiya.",
    description:
      "High-volume flared skirt with traditional Kutchi motifs, lightweight mirror work, and breathable cotton-silk lining built for energetic folk performances.",
    fabric: "Cotton Blend with Mirror & Thread Work",
    includes: ["Flared Chaniya", "Embroidered Choli", "Bandhani / Embroidered Dupatta"],
    defaultColors: [
      { name: "Rani & Mustard", hex: "#BE185D" },
      { name: "Cobalt & Orange", hex: "#1D4ED8" },
      { name: "Black & Multi", hex: "#1F2937" },
    ],
    accentGradient: "from-[#BE185D] via-[#D97706] to-[#1D4ED8]",
    image: "/images/real/costume-10.jpeg",
    gallery: ["/images/real/costume-10.jpeg", "/images/folk-garba-costume.jpg"],
  },
  {
    slug: "assam-bihu-muga-mekhela",
    name: "Assam Bihu Traditional Mekhela Chador",
    mainCategory: "folk",
    danceForm: "Bihu",
    state: "Assam",
    shortDescription: "Classic golden-ivory & red Assamese motif Bihu performance set.",
    description:
      "Traditional Bihu costume stitched for ease of movement during brisk Bihu steps, complete with iconic red-and-gold Assamese woven borders.",
    fabric: "Art Muga Silk & Cotton",
    includes: ["Mekhela (Skirt)", "Chador (Drape)", "Fitted Blouse"],
    defaultColors: [
      { name: "Muga Gold & Red", hex: "#CA8A04" },
      { name: "Ivory & Crimson", hex: "#991B1B" },
    ],
    accentGradient: "from-[#CA8A04] via-[#B45309] to-[#991B1B]",
    image: "/images/real/costume-11.jpeg",
    gallery: ["/images/real/costume-11.jpeg", "/images/folk-garba-costume.jpg"],
  },
  {
    slug: "maharashtra-lavani-nauvari-set",
    name: "Maharashtra Lavani Stitched Nauvari Saree",
    mainCategory: "folk",
    danceForm: "Lavani",
    state: "Maharashtra",
    shortDescription: "Pre-stitched kashta-style Nauvari costume with rich zari border.",
    description:
      "Ready-to-wear stitched Nauvari giving authentic Maharashtrian drape without pinning hassle—ideal for stage Lavani performances.",
    fabric: "Paithani-Style Art Silk",
    includes: ["Stitched Nauvari Dhoti-Saree", "Matching Blouse"],
    defaultColors: [
      { name: "Paithani Purple", hex: "#6B21A8" },
      { name: "Peacock Green", hex: "#15803D" },
      { name: "Magenta", hex: "#A21CAF" },
    ],
    accentGradient: "from-[#6B21A8] via-[#A21CAF] to-[#C89B3C]",
    image: "/images/real/costume-3.jpeg",
    gallery: ["/images/real/costume-3.jpeg", "/images/odissi-costume.jpg"],
  },
  {
    slug: "punjab-bhangra-giddha-ensemble",
    name: "Punjab Bhangra & Giddha Folk Set",
    mainCategory: "folk",
    danceForm: "Bhangra / Giddha",
    state: "Punjab",
    shortDescription: "Bright embroidered waistcoat, kurta, lungi/salwar & phulkari-style dupatta.",
    description:
      "Available for both men (kurta, tamba/lungi, embroidered jacket, pagri) and women (salwar-kameez, waistcoat, paranda/dupatta) in custom group sizes.",
    fabric: "Cotton Silk & Satin Blend",
    includes: ["Kurta / Kameez", "Embroidered Waistcoat", "Lungi / Salwar", "Turban or Dupatta"],
    defaultColors: [
      { name: "Saffron & Royal Blue", hex: "#EA580C" },
      { name: "Parrot Green & Pink", hex: "#16A34A" },
      { name: "Crimson & Gold", hex: "#DC2626" },
    ],
    accentGradient: "from-[#EA580C] via-[#DC2626] to-[#1D4ED8]",
    image: "/images/real/costume-5.jpeg",
    gallery: ["/images/real/costume-5.jpeg", "/images/folk-garba-costume.jpg"],
  },
  {
    slug: "rajasthan-ghoomar-poshak",
    name: "Rajasthan Ghoomar Royal Poshak",
    mainCategory: "folk",
    danceForm: "Ghoomar",
    state: "Rajasthan",
    shortDescription: "Full-circle Rajasthani ghaghra poshak with gota work and odhani.",
    description:
      "Crafted in our heritage workshop with generous circular flare for sweeping Ghoomar turns and shimmering stage presence.",
    fabric: "Georgette / Satin with Gota-Patti",
    includes: ["Full-Flare Ghaghra", "Kurti & Kanchali", "Gota Odhani"],
    defaultColors: [
      { name: "Bandhani Red", hex: "#B91C1C" },
      { name: "Kesariya Orange", hex: "#D97706" },
      { name: "Rani Pink", hex: "#DB2777" },
    ],
    accentGradient: "from-[#B91C1C] via-[#D97706] to-[#DB2777]",
    image: "/images/real/costume-7.jpeg",
    gallery: ["/images/real/costume-7.jpeg", "/images/folk-garba-costume.jpg"],
  },
  {
    slug: "contemporary-fusion-flow-costume",
    name: "Contemporary Stage & Fusion Flow Set",
    mainCategory: "contemporary",
    danceForm: "Contemporary",
    shortDescription: "Breathable, stretch-friendly asymmetric drape costume for contemporary & fusion.",
    description:
      "Designed for modern choreography, floor work, and Indo-contemporary fusion—combining sleek tailoring with unrestricted 4-way movement.",
    fabric: "Lycra-Georgette & Soft Crepe",
    includes: ["Tailored Asymmetric Top", "Flowing Palazzo / Culottes"],
    defaultColors: [
      { name: "Midnight Charcoal", hex: "#1F2937" },
      { name: "Wine & Gold", hex: "#7F1D1D" },
      { name: "Sage Teal", hex: "#0F766E" },
    ],
    accentGradient: "from-[#1F2937] via-[#0F766E] to-[#C89B3C]",
    image: "/images/contemporary-dance.jpg",
    featured: true,
  },
];

export function getCostumeBySlug(slug: string): Costume | undefined {
  return costumes.find((c) => c.slug === slug);
}
