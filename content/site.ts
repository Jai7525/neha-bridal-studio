export interface ServiceItem {
  numeral: "i" | "ii" | "iii" | "iv" | "v" | "vi";
  slug:
    | "bridal"
    | "engagement"
    | "reception"
    | "party"
    | "hair-styling"
    | "saree-draping";
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  bookingEventType: "Bridal" | "Engagement" | "Reception" | "Party" | "Multiple";
  startingNote: string;
  isSample: boolean;
  imageId: string;
}

export interface PackageItem {
  numeral: string;
  name: string;
  subtitle: string;
  priceAmount: number;
  samplePrice: string;
  featured?: boolean;
  featuredLabel?: string;
  description: string;
  inclusions: string[];
  functionValue: "Bridal" | "Engagement" | "Reception" | "Party" | "Multiple";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  brideName: string;
  city: string;
  ceremony: string;
  imageId: string;
}

function normalizeWhatsAppE164(raw?: string): string {
  const digits = (raw ?? "918925336189").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  return digits || "918925336189";
}

function formatWhatsAppDisplay(e164: string): string {
  if (e164.length === 12 && e164.startsWith("91")) {
    return `+91 ${e164.slice(2, 7)} ${e164.slice(7)}`;
  }
  return `+${e164}`;
}

const resolvedWhatsAppE164 = normalizeWhatsAppE164(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
);

export const siteConfig = {
  brand: {
    name: "NEHA",
    tagline: "Bridal Studio",
    city: "Chennai",
    district: "14 Temple Road, Anna Nagar, Chennai 600040",
    foundedYear: 2026,
    conceptFooterLine:
      "Concept project by Ranjini. Studio, names and imagery are fictional.",
  },
  meta: {
    titleSuffix: "The Art of Becoming a Bride",
    description:
      "NEHA Bridal Studio — luxury Indian bridal makeup concept. The Art of Becoming a Bride.",
  },
  nav: {
    menuButton: "Menu",
    closeButton: "Close",
    bookCta: "Book Your Date",
    links: [
      { label: "About", href: "#artist", numeral: "02" },
      { label: "Services", href: "#services", numeral: "03" },
      { label: "Gallery", href: "#gallery", numeral: "04" },
      { label: "Packages", href: "#packages", numeral: "05" },
      { label: "Testimonials", href: "#love", numeral: "06" },
      { label: "Book Your Date", href: "#book", numeral: "07" },
    ],
  },
  hero: {
    numeral: "01",
    eyebrow: "The Art of Bridal Beauty",
    brandTitle: "NEHA",
    brandSubtitle: "Bridal Studio",
    headlineLead: "The Art of",
    headlineItalic: "Becoming a Bride.",
    intro:
      "Where timeless traditions meet modern bridal elegance.",
    secondaryCtaLabel: "Explore Our Work",
    ctaLabel: "Book Your Date",
    scrollLabel: "Scroll to reveal",
    skipIntroLabel: "Skip intro",
  },
  artist: {
    numeral: "02",
    label: "The Artist",
    studioTag: "Anna Nagar, Chennai",
    headingLead: "Every Bride",
    headingItalic: "Has a Story.",
    pullQuote:
      "Beauty is more than makeup. It is the confidence, elegance, and emotion that make every bridal moment unforgettable.",
    signature: "Neha, founder",
    bioParagraphs: [
      "Neha has spent twelve years preparing brides for the morning of their wedding. Her work is quiet and skin-first: a glow that looks like you, only calmer, and colour chosen to sit well with your silk and your jewellery.",
      "She works with a small team, one bride at a time, and keeps the studio unhurried, so the hours before the ceremony feel like a pause and not a rush.",
    ],
    facts: [
      { label: "Creative Direction", value: "The art of becoming a bride" },
      { label: "Approach", value: "Skin-first, editorial" },
      { label: "Studio", value: "Anna Nagar, Chennai" },
      { label: "Appointments", value: "By enquiry, trials on request" },
    ],
  },
  services: {
    numeral: "03",
    label: "Signature Services",
    headingLead: "Editorial",
    headingItalic: "beauty craft",
    sampleNotice: "Sample offerings — confirm final service list before launch",
    marqueeText:
      "Bridal Makeup · Engagement · Reception · Party · Hair Styling · Saree Draping · ",
    additionalNote:
      "Party Makeup, Hair Styling & Saree Draping are also available on enquiry.",
    items: [
      {
        numeral: "i",
        slug: "bridal",
        title: "Bridal Makeup",
        subtitle: "Muhurtham and wedding ceremony",
        description:
          "Luminous complexion work, balanced eye definition, and calm morning preparation designed around traditional bridal attire.",
        duration: "3 to 4 hours",
        bookingEventType: "Bridal",
        startingNote: "Reserve",
        isSample: false,
        imageId: "service-bridal",
      },
      {
        numeral: "ii",
        slug: "engagement",
        title: "Engagement Makeup",
        subtitle: "Daylight and betrothal look",
        description:
          "Soft-focus skin finish and warm rose-kumkum tones balanced for natural light and intimate family gatherings.",
        duration: "2 to 3 hours",
        bookingEventType: "Engagement",
        startingNote: "Reserve",
        isSample: false,
        imageId: "service-engagement",
      },
      {
        numeral: "iii",
        slug: "reception",
        title: "Reception Makeup",
        subtitle: "Evening and candlelight look",
        description:
          "Velvet dimensionality and warm champagne glow crafted for evening lighting and formal celebration photography.",
        duration: "2 to 3 hours",
        bookingEventType: "Reception",
        startingNote: "Reserve",
        isSample: false,
        imageId: "service-reception",
      },
      {
        numeral: "iv",
        slug: "party",
        title: "Party Makeup",
        subtitle: "Bridal family and guests",
        description:
          "Refined, breathable makeup tailored for close family members and celebration guests.",
        duration: "90 minutes",
        bookingEventType: "Party",
        startingNote: "Reserve",
        isSample: false,
        imageId: "plate-04",
      },
      {
        numeral: "v",
        slug: "hair-styling",
        title: "Hair Styling",
        subtitle: "Classical and editorial silhouettes",
        description:
          "Traditional floral braiding, sculpted low chignons, and soft waves anchored comfortably for long ceremonies.",
        duration: "60 to 90 minutes",
        bookingEventType: "Multiple",
        startingNote: "Reserve",
        isSample: false,
        imageId: "plate-05",
      },
      {
        numeral: "vi",
        slug: "saree-draping",
        title: "Saree Draping",
        subtitle: "Silk and veil placement",
        description:
          "Precision silk pleating, pallu pinning, and veil balance integrated seamlessly with bridal dressing.",
        duration: "45 minutes",
        bookingEventType: "Bridal",
        startingNote: "Reserve",
        isSample: false,
        imageId: "plate-06",
      },
    ] satisfies ServiceItem[],
  },
  gallery: {
    numeral: "04",
    label: "Bridal Gallery",
    headingLead: "Moments",
    headingItalic: "before the aisle",
    countLabel: "06 plates · select to view",
    note: "Asymmetric editorial studies spanning macro skin finish, heirloom adornment, and full bridal silhouette.",
  },
  packages: {
    numeral: "05",
    label: "Bridal Packages",
    headingLead: "Curated",
    headingItalic: "bridal suites",
    enquireLabel: "Reserve this suite",
    customNoteLead: "Custom suites for destination weddings.",
    customNoteLink: "Write to us.",
    items: [
      {
        numeral: "01",
        name: "Essential Bridal",
        subtitle: "One ceremony",
        priceAmount: 18000,
        samplePrice: "₹18,000",
        description:
          "Focused bridal artistry tailored around a single wedding ceremony with calm, luminous longevity.",
        inclusions: [
          "Bridal makeup and hairstyling",
          "Saree or lehenga draping",
          "Pre-bridal skin prep",
          "1 touch-up kit for the day",
          "Trial not included",
        ],
        functionValue: "Bridal",
      },
      {
        numeral: "02",
        name: "Signature Bridal",
        subtitle: "Ceremony and reception",
        priceAmount: 35000,
        samplePrice: "₹35,000",
        featured: true,
        featuredLabel: "Most booked",
        description:
          "Two cohesive bridal looks guiding your calm transition from sacred ceremony to evening celebration.",
        inclusions: [
          "Two looks, ceremony and reception",
          "Bridal makeup, hairstyling and draping",
          "Complimentary trial session",
          "Mother of the bride styling",
          "On-site touch-up for 4 hours",
        ],
        functionValue: "Bridal",
      },
      {
        numeral: "03",
        name: "Royal Bridal",
        subtitle: "Multi-day celebrations",
        priceAmount: 65000,
        samplePrice: "₹65,000",
        description:
          "Complete multi-day bridal studio direction spanning engagement, wedding morning, and evening reception.",
        inclusions: [
          "Three looks: engagement, ceremony, reception",
          "Senior artist and assistant",
          "Two trial sessions",
          "Family styling for up to 3 people",
          "Travel within the city included",
        ],
        functionValue: "Multiple",
      },
    ] satisfies PackageItem[],
  },
  testimonials: {
    numeral: "06",
    label: "Client Love",
    headingLead: "Kind words",
    headingItalic: "from brides",
    items: [
      {
        id: "love-01",
        quote:
          "I woke up nervous and left the chair calm. She did not change my face, she made it look like the best version of my morning.",
        brideName: "Priya",
        city: "Chennai",
        ceremony: "Muhurtham",
        imageId: "client-priya",
      },
      {
        id: "love-02",
        quote:
          "Everyone said I looked like myself, only glowing. That is exactly what I asked for, and it lasted through eleven hours and a lot of tears.",
        brideName: "Ananya",
        city: "Bengaluru",
        ceremony: "Wedding and reception",
        imageId: "client-ananya",
      },
      {
        id: "love-03",
        quote:
          "The trial was unhurried, and she listened more than she talked. On the day, my mother cried when she saw me.",
        brideName: "Meera",
        city: "Coimbatore",
        ceremony: "Engagement",
        imageId: "client-meera",
      },
    ] satisfies TestimonialItem[],
  },
  booking: {
    numeral: "07",
    label: "Book Your Date",
    headingLead: "Your Special Day Deserves",
    headingItalic: "Something Beautiful.",
    intro:
      "Share your event details below to compose a direct WhatsApp enquiry. Sending opens WhatsApp — no booking is confirmed until availability is verified.",
    privacyNote:
      "Your enquiry opens directly in WhatsApp. Dates are held once availability is confirmed.",
    whatsappNumberE164: resolvedWhatsAppE164,
    phoneDisplay: formatWhatsAppDisplay(resolvedWhatsAppE164),
    emailDisplay: "hello@nehabridal.example",
    studioAddress: "14 Temple Road, Anna Nagar, Chennai 600040",
    hours: "Tuesday to Sunday, 9am to 7pm, by appointment",
    submitLabel: "Send on WhatsApp",
    fields: {
      name: { label: "Full Name", placeholder: "Your full name" },
      phone: { label: "Phone Number", placeholder: "+91 89253 36189" },
      date: { label: "Event Date", placeholder: "Select event date" },
      city: { label: "Event City / Venue", placeholder: "City or venue name" },
      functionType: {
        label: "Event Type",
        placeholder: "Select event type",
        options: [
          "Bridal",
          "Engagement",
          "Reception",
          "Party",
          "Multiple",
        ] as const,
      },
      message: {
        label: "Optional Message",
        placeholder: "Event timing, location, or styling notes",
      },
    },
  },
} as const;
