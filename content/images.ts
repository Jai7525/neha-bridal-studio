export interface BrandAsset {
  id: string;
  label: string;
  surface: "ivory" | "aubergine";
  svgSrc: string;
  pngSrc: string;
  width: number;
  height: number;
  notes: string;
}

export interface EditorialImage {
  id: string;
  plateNumber: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint: string;
  caption: string;
  credit: string;
  isPlaceholder: boolean;
  placeholderTone: "blush" | "aubergine" | "kumkum" | "charcoal";
}

export interface BridalSequenceConfig {
  desktopFrameCount: number;
  mobileFrameCount: number;
  masterPngDir: string;
  mobileMasterPngDir: string;
  desktopWebpPattern: string;
  mobileWebpPattern: string;
  posterSrc: string;
  mobilePosterSrc: string;
  openingEmblemSrc: string;
  hasSuppliedFrames: boolean;
}

/**
 * Configuration for the 42-frame scroll-controlled bridal sequence in Section 01.
 * Master PNGs remain untouched in /Bride_wearing_traditional_bridal/;
 * optimized WebP derivatives live under /public/frames/webp/.
 */
export const bridalSequenceConfig: BridalSequenceConfig = {
  desktopFrameCount: 42,
  mobileFrameCount: 42,
  masterPngDir: "/Bride_wearing_traditional_bridal/",
  mobileMasterPngDir: "/NEHA Intro Mobile 9x16 web_frames/",
  desktopWebpPattern: "/frames/webp/desktop/frame-{index}.webp",
  mobileWebpPattern: "/frames/webp/mobile/frame-{index}.webp",
  posterSrc: "/images/study-bridal-profile.webp",
  mobilePosterSrc: "/images/hero-poster-mobile.webp",
  openingEmblemSrc: "/brand/neha-emblem-opening.webp",
  hasSuppliedFrames: true,
};

/**
 * Brand logo assets located in /public/brand/ (do not edit SVG/PNG source files).
 */
export const brandAssets: BrandAsset[] = [
  {
    id: "wordmark-primary",
    label: "Wordmark · Primary (on Ivory)",
    surface: "ivory",
    svgSrc: "/brand/neha-logo-primary.svg",
    pngSrc: "/brand/neha-logo-primary.png",
    width: 510,
    height: 250,
    notes:
      "Deep Aubergine letterforms + Kumkum bindi & hairlines for Ivory grounds.",
  },
  {
    id: "wordmark-reversed",
    label: "Wordmark · Reversed (on Aubergine)",
    surface: "aubergine",
    svgSrc: "/brand/neha-logo-reversed.svg",
    pngSrc: "/brand/neha-logo-reversed.png",
    width: 510,
    height: 250,
    notes:
      "Soft Ivory letterforms + Champagne bindi & hairlines for Aubergine/Charcoal grounds.",
  },
  {
    id: "monogram-primary",
    label: "Monogram · Primary (on Ivory)",
    surface: "ivory",
    svgSrc: "/brand/neha-monogram.svg",
    pngSrc: "/brand/neha-monogram.png",
    width: 220,
    height: 300,
    notes: "Arch mark in Aubergine & Kumkum for favicon and compact light contexts.",
  },
  {
    id: "monogram-reversed",
    label: "Monogram · Reversed (on Aubergine)",
    surface: "aubergine",
    svgSrc: "/brand/neha-monogram-reversed.svg",
    pngSrc: "/brand/neha-monogram-reversed.png",
    width: 220,
    height: 300,
    notes: "Arch mark in Ivory & Champagne for dark editorial sections.",
  },
];

/**
 * Centralized editorial image manifest.
 * Uses supplied bridal derivatives first; editorial plate placeholders fill remaining slots until separate shoot photos are added.
 */
export const editorialImages: Record<string, EditorialImage> = {
  "hero-cover": {
    id: "hero-cover",
    plateNumber: "Plate 00",
    src: "/images/study-bridal-profile.webp",
    alt: "Indian bride wearing traditional kumkum saree, temple gold jewellery, and fresh jasmine flowers",
    width: 1280,
    height: 720,
    focalPoint: "68% 22%",
    caption: "Plate 00 · Bridal Reveal Final Portrait",
    credit: "Supplied Bridal Sequence Frame 42",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "artist-portrait": {
    id: "artist-portrait",
    plateNumber: "Plate 01",
    src: "/images/artist-portrait.webp",
    alt: "Makeup artist in a deep aubergine linen top holding a brush beside studio daylight and a lighted vanity mirror",
    width: 824,
    height: 1024,
    focalPoint: "50% 24%",
    caption: "Plate 01 · The Artist in Studio Light",
    credit: "Supplied Artist Portrait",
    isPlaceholder: false,
    placeholderTone: "blush",
  },
  "artist-detail": {
    id: "artist-detail",
    plateNumber: "Detail 01",
    src: "/images/study-jewelry-hands.webp",
    alt: "Close-up detail of antique temple gold necklace, mehendi hands, and glass bangles",
    width: 1280,
    height: 720,
    focalPoint: "50% 48%",
    caption: "Detail 01 · Heirloom & Mehendi Craft",
    credit: "Supplied Bridal Sequence Frame 14",
    isPlaceholder: false,
    placeholderTone: "charcoal",
  },
  "plate-01": {
    id: "plate-01",
    plateNumber: "Plate 02",
    src: "/images/study-veil-drape.webp",
    alt: "Bridal crimson silk veil with gold zari border framing a soft luminous bridal look",
    width: 1280,
    height: 720,
    focalPoint: "52% 28%",
    caption: "Plate 02 · Bridal Makeup & Veil Study (Sample)",
    credit: "Supplied Bridal Sequence Frame 20",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "plate-02": {
    id: "plate-02",
    plateNumber: "Plate 03",
    src: "/images/study-jewelry-hands.webp",
    alt: "Bridal hands with mehendi, bangles, and antique gold temple jewellery detail",
    width: 1280,
    height: 720,
    focalPoint: "52% 52%",
    caption: "Plate 03 · Jewellery & Bangles Detail (Sample)",
    credit: "Supplied Bridal Sequence Frame 14",
    isPlaceholder: false,
    placeholderTone: "charcoal",
  },
  "plate-03": {
    id: "plate-03",
    plateNumber: "Plate 04",
    src: "/images/hero-poster.webp",
    alt: "Full bridal ceremony portrait in soft warm temple lighting",
    width: 1280,
    height: 720,
    focalPoint: "55% 24%",
    caption: "Plate 04 · Ceremony Portrait (Sample)",
    credit: "Supplied Bridal Sequence Frame 28",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "plate-04": {
    id: "plate-04",
    plateNumber: "Plate 05",
    src: "/images/study-bridal-profile.webp",
    alt: "Three-quarter bridal profile highlighting clean skin luminosity and jasmine hair styling",
    width: 1280,
    height: 720,
    focalPoint: "70% 28%",
    caption: "Plate 05 · Three-Quarter Profile Study (Sample)",
    credit: "Supplied Bridal Sequence Frame 42",
    isPlaceholder: false,
    placeholderTone: "blush",
  },
  "plate-05": {
    id: "plate-05",
    plateNumber: "Plate 06",
    src: "/brand/neha-monogram.svg",
    alt: "Editorial hair styling and fresh jasmine gajra study placeholder",
    width: 1200,
    height: 900,
    focalPoint: "50% 50%",
    caption: "Plate 06 · Hair Styling Study (Placeholder)",
    credit: "Placeholder awaiting additional shoot asset",
    isPlaceholder: true,
    placeholderTone: "charcoal",
  },
  "plate-06": {
    id: "plate-06",
    plateNumber: "Detail 06",
    src: "/brand/neha-monogram.svg",
    alt: "Silk saree pleating and veil drape composition",
    width: 960,
    height: 1200,
    focalPoint: "50% 35%",
    caption: "Detail 06 · Silk Draping Study",
    credit: "Studio Reference",
    isPlaceholder: true,
    placeholderTone: "kumkum",
  },
  "service-bridal": {
    id: "service-bridal",
    plateNumber: "Plate 01",
    src: "/images/service-bridal.webp",
    alt: "Indian bride in crimson Kanjeevaram silk saree with temple gold jewellery, kumkum bindi, and jasmine gajra",
    width: 824,
    height: 1024,
    focalPoint: "50% 18%",
    caption: "Plate 01 · Muhurtham Bridal Look",
    credit: "Bridal Service Study",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "service-engagement": {
    id: "service-engagement",
    plateNumber: "Plate 02",
    src: "/images/service-engagement.webp",
    alt: "Smiling bride in pastel blush embroidered lehenga with soft natural daylight skin finish and waved hair",
    width: 824,
    height: 1024,
    focalPoint: "48% 18%",
    caption: "Plate 02 · Daylight Engagement Look",
    credit: "Engagement Service Study",
    isPlaceholder: false,
    placeholderTone: "blush",
  },
  "service-reception": {
    id: "service-reception",
    plateNumber: "Plate 03",
    src: "/images/service-reception.webp",
    alt: "Evening reception bride in deep aubergine silk saree with pearl kundan necklace and velvety berry lip",
    width: 824,
    height: 1024,
    focalPoint: "50% 16%",
    caption: "Plate 03 · Evening Reception Look",
    credit: "Reception Service Study",
    isPlaceholder: false,
    placeholderTone: "charcoal",
  },
  "gallery-01": {
    id: "gallery-01",
    plateNumber: "01 / 06",
    src: "/images/gallery-01.webp",
    alt: "Close-up of bridal eye makeup with warm copper shimmer eyeshadow, crisp winged kohl liner, kumkum bindi, and pearl maang tikka",
    width: 1024,
    height: 686,
    focalPoint: "55% 45%",
    caption: "Macro Copper Lid & Winged Kohl",
    credit: "Plate 01 · Eye Artistry",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "gallery-02": {
    id: "gallery-02",
    plateNumber: "02 / 06",
    src: "/images/gallery-02.webp",
    alt: "Close-up of pearl-strung gold nath nose ring paired with velvety matte crimson bridal lip and glowing skin finish",
    width: 824,
    height: 1024,
    focalPoint: "46% 36%",
    caption: "Heirloom Nath & Crimson Velvet Lip",
    credit: "Plate 02 · Jewellery & Lip",
    isPlaceholder: false,
    placeholderTone: "kumkum",
  },
  "gallery-03": {
    id: "gallery-03",
    plateNumber: "03 / 06",
    src: "/images/gallery-03.webp",
    alt: "Bridal hands adorned with intricate mehendi, crimson and aubergine glass bangles, and zari-embroidered lehenga skirt",
    width: 1024,
    height: 1024,
    focalPoint: "50% 50%",
    caption: "Mehendi, Chooda & Zari Craft",
    credit: "Plate 03 · Hands & Couture",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "gallery-04": {
    id: "gallery-04",
    plateNumber: "04 / 06",
    src: "/images/gallery-04.webp",
    alt: "Editorial flat-lay of studio brushes, velvet lipsticks, sindoor pot, antique brass mirror, jasmine blossoms, and aubergine silk borders",
    width: 1024,
    height: 686,
    focalPoint: "50% 50%",
    caption: "Atelier Kit, Brass Mirror & Jasmine",
    credit: "Plate 04 · Studio Flat-Lay",
    isPlaceholder: false,
    placeholderTone: "charcoal",
  },
  "gallery-05": {
    id: "gallery-05",
    plateNumber: "05 / 06",
    src: "/images/gallery-05.webp",
    alt: "Makeup artist gently dusting blush onto a seated bride before an illuminated studio vanity mirror",
    width: 824,
    height: 1024,
    focalPoint: "48% 28%",
    caption: "Vanity Brush Finishing Touch",
    credit: "Plate 05 · Dressing Room",
    isPlaceholder: false,
    placeholderTone: "blush",
  },
  "gallery-06": {
    id: "gallery-06",
    plateNumber: "06 / 06",
    src: "/images/gallery-06.webp",
    alt: "Full-length royal bridal portrait under a carved marble arch wearing an aubergine and crimson bridal lehenga with flowing blush veil",
    width: 686,
    height: 1024,
    focalPoint: "50% 18%",
    caption: "Royal Lehenga & Carved Arch Silhouette",
    credit: "Plate 06 · Full Bridal Portrait",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "client-priya": {
    id: "client-priya",
    plateNumber: "Client 01",
    src: "/images/client-priya.webp",
    alt: "Serene South Indian bride Priya in a crimson and gold Kanjeevaram silk saree with fresh white jasmine flowers",
    width: 600,
    height: 800,
    focalPoint: "52% 24%",
    caption: "Priya · Chennai Muhurtham",
    credit: "Client Portrait",
    isPlaceholder: false,
    placeholderTone: "kumkum",
  },
  "client-ananya": {
    id: "client-ananya",
    plateNumber: "Client 02",
    src: "/images/client-ananya.webp",
    alt: "Joyful bride Ananya in a deep aubergine-plum silk ensemble with luminous reception glow and pearl jewellery",
    width: 600,
    height: 800,
    focalPoint: "50% 24%",
    caption: "Ananya · Bengaluru Wedding and Reception",
    credit: "Client Portrait",
    isPlaceholder: false,
    placeholderTone: "aubergine",
  },
  "client-meera": {
    id: "client-meera",
    plateNumber: "Client 03",
    src: "/images/client-meera.webp",
    alt: "Bride-to-be Meera smiling warmly in pastel rose-blush embroidered silk and delicate pearl earrings by soft veranda light",
    width: 600,
    height: 800,
    focalPoint: "46% 24%",
    caption: "Meera · Coimbatore Engagement",
    credit: "Client Portrait",
    isPlaceholder: false,
    placeholderTone: "blush",
  },
};

export const galleryPlates: EditorialImage[] = [
  editorialImages["gallery-01"],
  editorialImages["gallery-02"],
  editorialImages["gallery-03"],
  editorialImages["gallery-04"],
  editorialImages["gallery-05"],
  editorialImages["gallery-06"],
];
