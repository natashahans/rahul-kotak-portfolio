export type MediaAsset = {
  url: string;
  poster?: string;
};

export type Project = {
  number: string;
  title: string;
  client: string;
  discipline: string;
  featured: boolean;
  shape: "landscape" | "portrait";
  media: MediaAsset;
  role: string;
  brief: string;
  deliverables: string;
  timeline: string;
  result: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder?: boolean;
};

export type SiteContent = {
  announcement: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryLabel: string;
    primaryUrl: string;
    secondaryLabel: string;
    media: MediaAsset;
  };
  clients: Array<{ name: string; logo?: string }>;
  projects: Project[];
  services: Array<{ number: string; title: string; description: string }>;
  testimonials: Testimonial[];
  about: {
    kicker: string;
    title: string;
    lead: string;
    body: string;
    portrait: string;
    availability: string[];
  };
  contact: {
    email: string;
    instagram: string;
    linkedin: string;
  };
  seo: { title: string; description: string; domain: string };
};

const project = (
  number: string,
  title: string,
  client: string,
  discipline: string,
  featured: boolean,
  shape: "landscape" | "portrait" = "landscape",
): Project => ({
  number,
  title,
  client,
  discipline,
  featured,
  shape,
  media: {
    url: `/videos/project-${number}.mp4`,
    poster: `/images/posters/project-${number}.jpg`,
  },
  role: "Creative direction, visual development and final production",
  brief: "Create a distinctive product film designed to hold attention and elevate the brand across digital channels.",
  deliverables: "Hero film, social cutdowns and campaign-ready visual assets",
  timeline: "Timeline to be confirmed with Rahul",
  result: "Campaign outcome to be confirmed with Rahul",
});

export const defaultContent: SiteContent = {
  announcement: "Available worldwide · Start a project ↗",
  hero: {
    eyebrow: "VISUAL ART DIRECTOR & SENIOR AI FILMMAKER · DUBAI",
    title: "Cinematic product films for brands that move fast.",
    description: "Product commercials, brand films and campaigns—created with AI and 3D.",
    primaryLabel: "Book a call",
    primaryUrl: "#contact",
    secondaryLabel: "View work →",
    media: { url: "/videos/hero-video.mp4", poster: "/images/posters/hero-video.jpg" },
  },
  clients: [
    { name: "Sospiro", logo: "/logos/sospiro-logo.png" },
    { name: "Ramon Bejar", logo: "/logos/ramon-bejar-logo.png" },
    { name: "Snowhite Arabia", logo: "/logos/snowhite-logo.png" },
    { name: "Doré", logo: "/logos/dore.png" },
    { name: "Christian Provenzano", logo: "/logos/christian.png" },
  ],
  projects: [
    project("01", "Nusuk Falak", "Nusuk", "Fragrance campaign · CGI", true),
    project("02", "Riiffs Parfums", "Riiffs Parfums", "Mezzo fragrance film · CGI", true),
    project("03", "Ramon Bejar", "Ramon Bejar", "Dream Hashimi · CGI", true),
    project("04", "Christian Provenzano", "Christian Provenzano", "Brand film · AI", true),
    project("05", "Doré", "Doré", "Fashion campaign · AI", false, "portrait"),
    project("06", "Riiffs Parfums", "Riiffs Parfums", "Product visualization · CGI", false),
    project("07", "Zenith", "Zenith", "Fragrance film · CGI", false),
    project("08", "Snowhite Arabia", "Snowhite Arabia", "Handcare commercial · AI", false, "portrait"),
    project("09", "Sospiro Mezzo", "Sospiro", "Botanical product film · CGI", false, "portrait"),
    project("10", "Sospiro", "Sospiro", "Brand campaign · AI", false),
  ],
  services: [
    { number: "01", title: "Product commercials", description: "Cinematic product films designed for launch, paid media and social." },
    { number: "02", title: "Brand films", description: "Complete visual stories shaped around the brand and its audience." },
    { number: "03", title: "Campaigns", description: "A connected system of campaign films and stills across every channel." },
  ],
  testimonials: [
    { quote: "Rahul translated a loose product idea into a complete visual world. The final film felt premium, focused and ready for launch.", name: "Amina Rahman", role: "Brand Director", company: "Luxury fragrance brand" },
    { quote: "The process was clear from the first frame to final delivery. Rahul moved quickly without losing the detail that makes the work feel cinematic.", name: "Omar Khalid", role: "Marketing Lead", company: "Consumer brand" },
    { quote: "What stood out was the consistency. Every asset felt part of the same campaign, and the final result gave the product a much stronger presence.", name: "Leila Morgan", role: "Creative Producer", company: "Independent agency" },
  ],
  about: {
    kicker: "About Rahul",
    title: "Commercial vision. Built end to end.",
    lead: "I’m Rahul Kotak, a Dubai-based Visual Art Director and Senior AI Filmmaker creating cinematic product advertising for international brands.",
    body: "I take every project from the first concept through to the final cut. Clients get polished, commercial-ready work—delivered faster and at a fraction of traditional production cost.",
    portrait: "/images/rahul-kotak-portrait.jpg",
    availability: ["Currently working with 20+ brands", "Based in Dubai", "Available worldwide"],
  },
  contact: {
    email: "rkotak99@gmail.com",
    instagram: "https://www.instagram.com/rahulkotak.co/",
    linkedin: "https://www.linkedin.com/in/rahul-kotak-398395331/",
  },
  seo: {
    title: "Rahul Kotak — Visual Art Director & Senior AI Filmmaker",
    description: "Dubai-based Visual Art Director and Senior AI Filmmaker creating cinematic product commercials, brand films and CGI campaigns for international brands.",
    domain: "https://rahulkotak.com",
  },
};
