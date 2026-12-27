// All site copy lives here, so text edits never touch layout code.

export const email = "jolubomehin@gmail.com";

export const nav = {
  logo: "LOROMI",
  links: [
    { label: "WORK", href: "/#work" },
    { label: "ABOUT", href: "/#about" },
    { label: "RESUME", href: "#" }, // TODO: link to résumé PDF
  ],
};

export const hero = ["Digital Experiences", "Designed for", "People & Businesses"];
export const heroRole = "Product Designer at Kudy";

export const intro =
  "I'm Loromi - a digital experience designer with experience across Fintech, B2B, SaaS and emerging technology.";

/** Shown in the hero next to a live clock */
export const location = { city: "London, UK", timeZone: "Europe/London" };

/**
 * Motion & UI carousel on the homepage.
 * Each item shows a placeholder until `src` is set: a video (.mp4) or an image in /public/showcase/.
 * Add `poster` for videos. `ratio` is width / height of the card (all cards share one height).
 * `full` shows the whole screen edge to edge (no parallax zoom), for app recordings shaped like the card.
 */
export type ShowcaseItem = { title: string; tag: string; src?: string; poster?: string; ratio?: number; full?: boolean };

export const showcase: ShowcaseItem[] = [
  {
    title: "Mood check-in and guided breathing",
    tag: "Mobile · Motion",
    src: "/showcase/mood-to-breath.mp4",
    poster: "/showcase/mood-to-breath.jpg",
    full: true,
  },
  {
    title: "Pull-to-send payment",
    tag: "Mobile · Motion",
    src: "/showcase/send-money-sling.mp4",
    poster: "/showcase/send-money-sling.jpg",
    full: true,
  },
  {
    title: "Buying a fund",
    tag: "Mobile · Motion",
    src: "/showcase/fora-buy-fund.mp4",
    poster: "/showcase/fora-buy-fund.jpg",
    full: true,
  },
  {
    title: "Subscription wheel",
    tag: "Mobile · Motion",
    src: "/showcase/subscription-wheel.mp4",
    poster: "/showcase/subscription-wheel.jpg",
    full: true,
  },
  { title: "Checkout", tag: "Mobile · Motion" },
  { title: "Data visualisation", tag: "Web · UI" },
  { title: "Design system", tag: "Components" },
  { title: "AI assistant", tag: "Web · Motion" },
  { title: "Notifications", tag: "Mobile · UI" },
  { title: "Landing page", tag: "Web · Motion" },
];


export type Project = {
  slug: string;
  title: string;
  description: string;
  /** Card background (same colour as the video's own background) */
  color: string;
  /** Light background needs dark label text (placeholder only) */
  light?: boolean;
  /** Width / height of the media box on phones (matches the video's own shape) */
  mobileRatio: number;
  /** Preview video in /public/videos; poster lives in /public/videos/posters/<slug>.jpg */
  video?: string;
  /** "cover" fills the card (landscape screens); "contain" shows the whole phone mockup */
  fit?: "cover" | "contain";
};

export const projects: Project[] = [
  {
    slug: "fora",
    title: "Fora",
    description:
      "End-to-end product and visual design to simplify investment management for modern investors",
    color: "#141414",
    mobileRatio: 358 / 234,
    video: "/videos/fora.mp4",
    fit: "cover",
  },
  {
    slug: "an-urban-rose",
    title: "An Urban Rose",
    description: "A digital experience to bring an immersive experience for conscious fashion.",
    color: "#141414",
    mobileRatio: 966 / 1080,
    video: "/videos/an-urban-rose.mp4",
    fit: "contain",
  },
  {
    slug: "socius-ai",
    title: "Socius AI",
    description:
      "Bringing transparency and control to workplace AI, enabling teams to collaborate with AI more confidently and responsibly.",
    color: "#141414",
    mobileRatio: 358 / 245,
    video: "/videos/socius-ai.mp4",
    fit: "cover",
  },
];

export const about = {
  highlight: "Over six years of experience building thoughtful digital experiences that scale.",
  paragraphs: [
    "I’m Loromi, a London-based Product Designer with over six years of experience creating digital products, primarily in fintech. I specialise in simplifying complex problems and transforming them into intuitive, accessible experiences that balance user needs with business goals.",
    "Having recently completed my MSc in User Experience Design at Kingston University, I continue to build on my experience with a deeper understanding of user behaviour, research, and design strategy.",
    "I’m a systems thinker who believes the best design decisions come from understanding the problem before jumping to solutions. I draw on user research, qualitiative and quantitative analysis, and usability testing to uncover insights, challenge assumptions, and guide the design process. From mapping complex user journeys to refining the smallest interface details, I approach each project with curiosity, structure, and a focus on the bigger picture.",
    "My goal is to create products that feel effortless to use, solve meaningful problems, and deliver lasting value for both people and businesses.",
  ],
};

export const roles = [
  {
    years: "2020 - Now",
    company: "Kudy Financials",
    title: "Lead Product Designer",
    location: "Milton Keynes, United Kingdom",
    description:
      "At Kudy Financials, a global alternative investment manager operating across Nigeria, Europe, and the US, I lead product design for digital investment platforms, creating intuitive experiences that simplify investment management and help clients manage their portfolios with confidence",
  },
  {
    years: "2019 - 2020",
    company: "Crubles",
    title: "UI/UX Designer",
    location: "Lagos, Nigeria",
    description:
      "At Crubles, a book-lending platform, I worked as a UI/UX Designer, designing intuitive digital experiences that made it easier for users to discover, borrow, and manage books.",
  },
  {
    years: "2018 - 2019",
    company: "Oouth",
    title: "Design Intern",
    location: "Lagos, Nigeria",
    description:
      "I worked as a Design Intern at OOUTH (Olabisi Onabanjo University Teaching Hospital), contributing to digital design projects and applying UI/UX principles to create intuitive, user-centred experiences.",
  },
];

export const contact = {
  heading: "LET'S CHAT",
  left: [
    { label: "LINKEDIN", href: "#" },
    { label: "TWITTER", href: "#" },
  ],
  right: [
    { label: "JOLUBOMEHIN@GMAIL.COM", href: "mailto:jolubomehin@gmail.com" },
    { label: "BEHANCE", href: "#" },
    { label: "DRIBBBLE", href: "#" },
  ],
};
