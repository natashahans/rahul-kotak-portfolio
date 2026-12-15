export type MediaAsset = {
  url: string;
  mobileUrl?: string;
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
  "workHeading": "Selected films",
  "workOutro": "More work available on request.",
  "workContactLabel": "Start a project ↗",
  "workHint": "Fragrance campaigns and product films.",
  "servicesLabel": "Commercial services",
  "servicesHeading": "Commercial production services.",
  "servicesNote": "One production partner—from concept and art direction to final delivery.",
  "testimonialsLabel": "Client perspective",
  "testimonialsHeading": "Trusted to carry the idea through.",
  "portraitCaption": "Rahul Kotak · Visual artist",
  "instagramButton": "Message on Instagram",
  "footerHeading": "Have a brief?",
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
    media: MediaAsset & { mobilePoster?: string; posterPreview?: string; mobilePreview?: string };
  };
  clients: Array<{ _key?: string; name: string; logo?: string; aspectRatio?: number }>;
  projects: Project[];
  services: Array<{ _key?: string; number: string; title: string; description: string; still?: string }>;
  testimonials: Testimonial[];
  about: {
    kicker: string;
    title: string;
    lead: string;
    body: string;
    portrait: string;
    portraitPreview?: string;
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
    media: { url: "/videos/hero-video.mp4", poster: "/images/posters/sospiro-wide.webp", mobilePoster: "/images/posters/sospiro-portrait.webp" },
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
    portraitPreview: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAGAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8IAEQgAGAAQAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAMCBAEFAAYHCAkKC//EAMMQAAEDAwIEAwQGBAcGBAgGcwECAAMRBBIhBTETIhAGQVEyFGFxIweBIJFCFaFSM7EkYjAWwXLRQ5I0ggjhU0AlYxc18JNzolBEsoPxJlQ2ZJR0wmDShKMYcOInRTdls1V1pJXDhfLTRnaA40dWZrQJChkaKCkqODk6SElKV1hZWmdoaWp3eHl6hoeIiYqQlpeYmZqgpaanqKmqsLW2t7i5usDExcbHyMnK0NTV1tfY2drg5OXm5+jp6vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAQIAAwQFBgcICQoL/8QAwxEAAgIBAwMDAgMFAgUCBASHAQACEQMQEiEEIDFBEwUwIjJRFEAGMyNhQhVxUjSBUCSRoUOxFgdiNVPw0SVgwUThcvEXgmM2cCZFVJInotIICQoYGRooKSo3ODk6RkdISUpVVldYWVpkZWZnaGlqc3R1dnd4eXqAg4SFhoeIiYqQk5SVlpeYmZqgo6SlpqeoqaqwsrO0tba3uLm6wMLDxMXGx8jJytDT1NXW19jZ2uDi4+Tl5ufo6ery8/T19vf4+fr/2wBDAAICAgICAgMCAgMFAwMDBQYFBQUFBggGBgYGBggKCAgICAgICgoKCgoKCgoMDAwMDAwODg4ODg8PDw8PDw8PDw//2wBDAQICAgQEBAcEBAcQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/2gAMAwEAAhEDEQAAAfpe/wCW5XbOt4yzGL//2gAIAQEAAQUCuF2e22u3qs9ytPF9jbX3hr6rt4ttw8PfWTdmPwn9TUWNr//aAAgBAxEBPwERY+H/2gAIAQIRAT8BM0+X/9oACAEBAAY/AlXl9IIYUcVFx3tksSwyiqVB3sV1N7vGhOefGmGvDzY2+NGEu39KvjmSQXKgH99JGn9df6nudz+0uNH4An+t/wD/xAAzEAEAAwACAgICAgMBAQAAAgsBEQAhMUFRYXGBkaGxwfDREOHxIDBAUGBwgJCgsMDQ4P/aAAgBAQABPyGNdfVJw41W6QWBDDDzuN6YQyEoSI1xHuyDB5QgvzonqxFn5U1rx4B9xX//2gAMAwEAAhEDEQAAELCf/8QAMxEBAQEAAwABAgUFAQEAAQEJAQARITEQQVFhIHHwkYGhsdHB4fEwQFBgcICQoLDA0OD/2gAIAQMRAT8QHJd7/9oACAECEQE/EEj0v//aAAgBAQABPxA9K6UjAAKCAAq9VDohwKYACCIgiQ1bAbiCGhBnNyElCsIjeZctyK8Q4xIQe9x0oPiJ0X3/AD13jf/Z",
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
