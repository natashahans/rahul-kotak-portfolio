export type MediaAsset = {
  url: string;
  poster?: string;
};

export type Project = {
  number: string;
  title: string;
  discipline: string;
  featured: boolean;
  shape: "landscape" | "portrait";
  media: MediaAsset;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder?: boolean;
};

export const defaultPageCopy = {
  "clientsHeading": "Helping 20+ brands stand out",
  "workLabel": "Selected work",
  "workHeading": "A selection of recent films.",
  "workOutro": "More work available on request.",
  "workContactLabel": "Start a project ↗",
  "workHint": "Scroll to explore · Use the controls to pause",
  "servicesLabel": "Commercial services",
  "servicesHeading": "Commercial production services.",
  "servicesNote": "One production partner—from concept and art direction to final delivery.",
  "testimonialsLabel": "Client perspective",
  "testimonialsHeading": "Trusted to carry the idea through.",
  "portraitCaption": "Rahul Kotak · Visual artist",
  "instagramButton": "Message on Instagram",
  "backToTop": "Back to top",
  "portfolioNav": "Portfolio",
  "servicesNav": "Services",
  "testimonialsNav": "Testimonials",
  "aboutNav": "About"
};

export type PageCopy = typeof defaultPageCopy;

export type SiteContent = {
  copy: PageCopy;
  wordmark: string;
  announcement: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryLabel: string;
    primaryUrl: string;
    media: MediaAsset;
  };
  clients: Array<{ name: string; logo?: string }>;
  projects: Project[];
  services: Array<{ number: string; title: string; description: string; still?: string }>;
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
  discipline: string,
  featured: boolean,
  shape: "landscape" | "portrait" = "landscape",
): Project => ({
  number,
  title,
  discipline,
  featured,
  shape,
  media: {
    url: `/videos/project-${number}.mp4`,
    poster: `/images/posters/project-${number}.jpg`,
  },
});

export const defaultContent: SiteContent = {
  copy: defaultPageCopy,
  wordmark: "/logos/rahul-logo.png",
  announcement: "Dubai · Available worldwide",
  hero: {
    eyebrow: "VISUAL ART DIRECTOR & SENIOR AI FILMMAKER · DUBAI",
    title: "Cinematic product films for brands that move fast.",
    description: "Product commercials and campaigns for brands and agencies. Built at AI speed, at a fraction of traditional cost.",
    primaryLabel: "Get in touch",
    primaryUrl: "#contact",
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
    project("01", "Nusuk Falak", "Fragrance campaign · CGI", true),
    project("02", "Riiffs Parfums", "Mezzo fragrance film · CGI", true),
    project("03", "Ramon Bejar", "Dream Hashimi · CGI", true),
    {
      number: "04",
      title: "Christian Provenzano",
      discipline: "Brand film · AI",
      featured: true,
      shape: "landscape",
      media: { url: "", poster: "/images/posters/project-04.jpg" },
    },
    project("05", "Doré", "Fashion campaign · AI", false, "portrait"),
    project("06", "Riiffs Parfums", "Product visualization · CGI", false),
    project("07", "Zenith", "Fragrance film · CGI", false),
    project("08", "Snowhite Arabia", "Handcare commercial · AI", false, "portrait"),
    project("09", "Sospiro Mezzo", "Botanical product film · CGI", false, "portrait"),
    project("10", "Sospiro", "Brand campaign · AI", false),
  ],
  services: [
    { number: "01", title: "Product Commercials", description: "Cinematic product films designed for launch, paid media and social." },
    { number: "02", title: "Creative Direction", description: "Concepts, visual language and campaign thinking." },
    { number: "03", title: "Campaign Photos", description: "A connected system of campaign films and stills across every channel." },
    { number: "04", title: "Consistent Content", description: "Develop a premium visual system that strengthens the brand’s presence." },
  ],
  testimonials: [
    { quote: "Definitely one of my best service providers of the year, smooth understanding, fast and efficient.", name: "Coco Kha", role: "Founder", company: "The French Touch" },
    { quote: "Hats off to the amazing masterpieces. we are truly grateful for it!", name: "Osama Imran", role: "Founder", company: "The Coco's Deli" },
    { quote: "Rahul's work truly elevated my brand and gave it the competitive edge I was looking for.", name: "Wania Janjua", role: "Founder", company: "Selenia" },
  ],
  about: {
    kicker: "About Rahul",
    title: "Next-gen commercial creative.",
    lead: "I’m Rahul Kotak, a Dubai-based Visual Art Director and Senior AI Filmmaker creating cinematic product advertising for international brands.",
    body: "From concept, character design, asset creation, and world-building to the final cut, I create hyper-realistic product commercials, CGI advertising, and complete brand campaigns across video and photography—delivered polished, commercial-ready, and faster than traditional production.",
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
