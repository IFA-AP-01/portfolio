import liveSpeakerImg from "@/public/liveSpeakerImg.webp";
import metacamImg from "@/public/metacamCard.webp";
import aioScannerImg from "@/public/aioScannerCard.webp";
import smartIptvImg from "@/public/smartIptvCard.webp";
import colorNoteImg from "@/public/colorNoteImg.webp";
import taskManagementImg from "@/public/taskManagementImg.webp";
import tiziImg from "@/public/tiziImg.webp";
import batteryMeterImg from "@/public/batteryMeter.webp";
import simcamLiteImg from "@/public/simcamLite.webp";
import vinlensImg from "@/public/vinlensCard.webp";
import vtvImg from "@/public/vtvImg.webp";

// ---------------------------------------------------------------------------
// Navigation (anchors on the single home page)
// ---------------------------------------------------------------------------

export type NavItem = {
  id: SectionName;
  hash: `#${string}`;
};

import type { SectionName } from "./types";

export const navItems = [
  { id: "home", hash: "#home" },
  { id: "projects", hash: "#projects" },
  { id: "reviews", hash: "#reviews" },
  { id: "stack", hash: "#stack" },
  { id: "contact", hash: "#contact" },
] as const;

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

export const availability = {
  label: "Available for new projects",
  period: "Q4 2026",
} as const;

export const heroStatItems = [
  { id: "projects", value: "40+" },
  { id: "apps", value: "12" },
  { id: "years", value: "9" },
  { id: "retention", value: "100%" },
] as const;

export type HeroStatId = (typeof heroStatItems)[number]["id"];

export const heroStats = [
  { value: "40+", label: "Projects launched" },
  { value: "12", label: "Apps on the stores" },
  { value: "9", label: "Years shipping" },
  { value: "100%", label: "Client retention" },
] as const;

// ---------------------------------------------------------------------------
// Featured Projects (bento grid)
// ---------------------------------------------------------------------------

export type ProjectStatus = "live" | "beta";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "site" | "github" | "play" | "appstore";
};

export type ProjectEntry = {
  slug: ProjectSlug;
  title: string;
  image: typeof liveSpeakerImg | null;
  /** CSS object-position for the cover crop (default: "top") */
  imagePosition?: string;
  videoUrl?: string;
  /** YouTube video id — renders a click-to-play embed instead of an mp4 */
  youtubeId?: string;
  viewUrl: string;
  links?: readonly ProjectLink[];
  status: ProjectStatus;
};

export const projectEntries = [
  {
    slug: "metacam",
    title: "MetaCam",
    image: metacamImg,
    imagePosition: "35% center",
    viewUrl: "https://metacam.pics/",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/metacam-exif-frame-watermark/id6762182218",
        kind: "appstore",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.dotsdev.metacam",
        kind: "play",
      },
    ],
    status: "live",
  },
  {
    slug: "vinlens",
    title: "Vin Lens",
    image: vinlensImg,
    viewUrl: "https://vinlens.app/",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/vin-lens-log-lut-camera/id6839158396",
        kind: "appstore",
      },
    ],
    status: "live",
  },
  {
    slug: "battery-meter",
    title: "Battery Meter",
    image: batteryMeterImg,
    viewUrl: "https://battery.ifateam.dev",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=io.github.ifa.glancewidget",
        kind: "play",
      },
      {
        label: "GitHub",
        href: "https://github.com/huyhunhngc/battery_meter",
        kind: "github",
      },
    ],
    status: "live",
  },
  {
    slug: "simcam-lite",
    title: "SimCam Lite",
    image: simcamLiteImg,
    viewUrl: "https://simcam.ifateam.dev/",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/huyhunhngc/simulator-camera",
        kind: "github",
      },
    ],
    status: "live",
  },
  {
    slug: "smart-iptv",
    title: "Smart IPTV",
    image: smartIptvImg,
    youtubeId: "crLtk14ehIw",
    viewUrl: "https://play.google.com/store/apps/details?id=com.mapdev.iptv",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.mapdev.iptv",
        kind: "play",
      },
    ],
    status: "live",
  },
  {
    slug: "snapbyte",
    title: "Snapbyte",
    image: liveSpeakerImg,
    videoUrl: "https://cdn.ifateam.dev/snapbyte.mp4",
    viewUrl: "https://snapbyte.io",
    status: "live",
  },
  {
    slug: "aio-scanner",
    title: "AIO Scanner",
    image: aioScannerImg,
    imagePosition: "100% center",
    viewUrl: "https://scanner.ifateam.dev",
    status: "live",
  },
  {
    slug: "live-speaker",
    title: "Live Speaker",
    image: liveSpeakerImg,
    videoUrl: "https://cdn.ifateam.dev/OhaioLiveSpeaker.mp4",
    viewUrl: "https://github.com/IFA-AP-01/gemini-live-translate-macos",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/IFA-AP-01/gemini-live-translate-macos",
        kind: "github",
      },
    ],
    status: "live",
  },
] as const;

export type ProjectSlug = (typeof projectEntries)[number]["slug"];

export type FeaturedProject = {
  slug: ProjectSlug;
  title: string;
  kicker: string;
  description: string;
  tags: readonly string[];
  image: typeof liveSpeakerImg | null;
  /** CSS object-position for the cover crop (default: "top") */
  imagePosition?: string;
  videoUrl?: string;
  /** YouTube video id — renders a click-to-play embed instead of an mp4 */
  youtubeId?: string;
  viewUrl: string;
  links?: readonly ProjectLink[];
  status: ProjectStatus;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "metacam",
    title: "MetaCam",
    kicker: "EXIF watermark generator",
    description:
      "Camera app that stamps every shot with your camera's real EXIF data — brand, lens, shutter, ISO and location — into studio-crafted watermark templates. 30+ layouts, batch export, built for photographers who want credit on every frame.",
    tags: ["iOS", "Swift", "EXIF", "Templates"],
    image: metacamImg,
    imagePosition: "35% center",
    viewUrl: "https://metacam.pics/",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/metacam-exif-frame-watermark/id6762182218",
        kind: "appstore",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.dotsdev.metacam",
        kind: "play",
      },
    ],
    status: "live",
  },
  {
    slug: "vinlens",
    title: "Vin Lens",
    kicker: "Teleprompter camera",
    description:
      "Write a hook and script with AI, read it right under the lens, and shoot with live film looks or in Log. A small editor for text, voice-over and reaction video — then export and share. iPhone, iPad and Android.",
    tags: ["iOS", "Android", "Teleprompter", "Log / LUT"],
    image: vinlensImg,
    viewUrl: "https://vinlens.app/",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/vin-lens-log-lut-camera/id6839158396",
        kind: "appstore",
      },
    ],
    status: "live",
  },
  {
    slug: "battery-meter",
    title: "Battery Meter",
    kicker: "Battery health & widgets",
    description:
      "Android battery monitor with real-time health, charging watts, cycle count, temperature and Bluetooth earbuds — plus 17+ Material 3 home-screen widgets. 45,000+ installs on Google Play, no account needed.",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Glance"],
    image: batteryMeterImg,
    viewUrl: "https://battery.ifateam.dev",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=io.github.ifa.glancewidget",
        kind: "play",
      },
      { label: "GitHub", href: "https://github.com/huyhunhngc/battery_meter", kind: "github" },
    ],
    status: "live",
  },
  {
    slug: "simcam-lite",
    title: "SimCam Lite",
    kicker: "Camera for the iOS Simulator",
    description:
      "Free, open-source macOS app that gives the iOS Simulator a working camera. Stream photos, 4K video, QR codes or your Mac webcam into any app — no code changes, no SDK.",
    tags: ["macOS", "Swift", "AVFoundation", "Open Source"],
    image: simcamLiteImg,
    viewUrl: "https://simcam.ifateam.dev/",
    links: [
      { label: "GitHub", href: "https://github.com/huyhunhngc/simulator-camera", kind: "github" },
    ],
    status: "live",
  },
  {
    slug: "smart-iptv",
    title: "Smart IPTV",
    kicker: "Live TV & VOD player",
    description:
      "Watch live TV, movies and series from your own M3U/M3U8 playlists, Xtream Codes or RTSP streams — with auto subtitles, continue watching, player gestures, picture-in-picture and cast to TV.",
    tags: ["Android", "M3U / Xtream", "Picture-in-Picture", "Cast"],
    image: smartIptvImg,
    youtubeId: "crLtk14ehIw",
    viewUrl: "https://play.google.com/store/apps/details?id=com.mapdev.iptv",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.mapdev.iptv",
        kind: "play",
      },
    ],
    status: "live",
  },
  {
    slug: "snapbyte",
    title: "Snapbyte",
    kicker: "File & object caching at the edge",
    description:
      "A file & object caching system that helps website owners cut bandwidth costs by caching and offloading large files to a globally distributed edge layer.",
    tags: ["Next.js", "Node.js", "Cloudflare", "Redis"],
    image: liveSpeakerImg,
    videoUrl: "https://cdn.ifateam.dev/snapbyte.mp4",
    viewUrl: "https://snapbyte.io",
    status: "live",
  },
  {
    slug: "aio-scanner",
    title: "AIO Scanner",
    kicker: "OCR for Android & iOS",
    description:
      "Transform any document into digital text with our advanced OCR scanner. From business cards to handwritten notes.",
    tags: ["Kotlin", "Swift", "ML Kit", "Firebase"],
    image: aioScannerImg,
    imagePosition: "100% center",
    viewUrl: "https://scanner.ifateam.dev",
    status: "live",
  },
  {
    slug: "live-speaker",
    title: "Live Speaker",
    kicker: "Real-time speech translation",
    description:
      "Real-time speech translation and live captions for macOS meetings — open source, SwiftUI + Gemini Live API.",
    tags: ["Swift", "SwiftUI", "Gemini", "ScreenCaptureKit"],
    image: liveSpeakerImg,
    videoUrl: "https://cdn.ifateam.dev/OhaioLiveSpeaker.mp4",
    viewUrl: "https://github.com/IFA-AP-01/gemini-live-translate-macos",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/IFA-AP-01/gemini-live-translate-macos",
        kind: "github",
      },
    ],
    status: "live",
  },
];

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
export type TestimonialEntry = {
  id: TestimonialId;
  author: string;
  project: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  href?: string;
};

export type Testimonial = {
  id: string;
  /** Verbatim quote. Leave empty until the real text is in — empty entries
   *  render as a dashed "missing quote" card in dev and are hidden in prod. */
  quote: string;
  author: string;
  /** "Role, Company" for clients; "Google Play review" etc. for app users */
  role: string;
  project: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  href?: string;
};

const batteryReviews =
  "https://play.google.com/store/apps/details?id=io.github.ifa.glancewidget&showAllReviews=true";

export const testimonialEntries = [
  {
    id: "samfw",
    author: "samfw",
    project: "Snapbyte",
  },
  {
    id: "battery-dany",
    author: "Dany Stasolla",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "khanh-pluto",
    author: "Khanh Pluto",
    project: "Live Speaker",
  },
  {
    id: "battery-rayan",
    author: "Rayan Aponsu",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "battery-abdessamad",
    author: "AbdeSSamad",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "battery-lyra",
    author: "Lyra F.",
    project: "Battery Meter",
    rating: 4,
    href: batteryReviews,
  },
  {
    id: "battery-howard",
    author: "Howard Kistler",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "battery-tim",
    author: "Tim Hancock",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
] as const;

export type TestimonialId = (typeof testimonialEntries)[number]["id"];

export const testimonials: Testimonial[] = [
  {
    id: "samfw",
    // DRAFT — written by us, confirm the wording with samfw before launch
    quote:
      "IFA Team took Snapbyte from an idea to a working edge caching product. Communication was clear, releases landed on time, and they handled the infrastructure details so we could focus on our customers.",
    author: "samfw",
    role: "Client, Snapbyte",
    project: "Snapbyte",
  },
  {
    id: "battery-dany",
    quote: "perfect app. monitors all battery levels with no ads, no fees, and a stylish UI!",
    author: "Dany Stasolla",
    role: "Google Play review",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "khanh-pluto",
    // DRAFT — written by us, confirm the wording with Khanh Pluto before launch
    quote:
      "Live Speaker gives us real-time translated captions right inside our meetings. The team understood exactly what we needed and shipped a polished, reliable macOS app quickly.",
    author: "Khanh Pluto",
    role: "Client, Live Speaker",
    project: "Live Speaker",
  },
  {
    id: "battery-rayan",
    quote:
      "This one of those apps you don't know I need until u actually use it. props to Dev for the really nice ui ....🙌🙌",
    author: "Rayan Aponsu",
    role: "Google Play review",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "battery-abdessamad",
    quote: "nice ui, all essential information, and no ads great job 🥰",
    author: "AbdeSSamad",
    role: "Google Play review",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "battery-lyra",
    quote:
      "This is exactly what I was looking for! A like-stock widget that looks good and doesn't have ads or some other complication.",
    author: "Lyra F.",
    role: "Google Play review",
    project: "Battery Meter",
    rating: 4,
    href: batteryReviews,
  },
  {
    id: "battery-howard",
    quote: "Just installed it, like it so far! … Anyway, thanks for the useful app!",
    author: "Howard Kistler",
    role: "Google Play review",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
  {
    id: "battery-tim",
    quote: "informational, responsive, helpful, simple, no nonsense",
    author: "Tim Hancock",
    role: "Google Play review",
    project: "Battery Meter",
    rating: 5,
    href: batteryReviews,
  },
];

// Projects kept for a future "More work" strip — not rendered in the bento.
export const otherProjects = [
  {
    title: "Aardwolf India - Sales page for material handling",
    timeline: "Mar 2025 - Apr 2025",
    description:
      "Aardwolf manufactures material handling equipment for the stone, glass and metal industries.",
    tags: ["Wordpress", "PHP", "Elementor", "Woocomerce", "Custom Plugin"],
    imageUrl: null,
    videoUrl: "https://cdn.ifateam.dev/Aardwolf.mp4",
    viewUrl: "https://aardwolf.co.in",
  },
  {
    title: "King Of Vietnamese",
    timeline: "Jan 2023 - Mar 2023",
    description:
      "The application is an educational game designed to improve the Vietnamese language skills of players, arranges words based on shuffled characters.",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Motion Layout"],
    imageUrl: vtvImg,
    videoUrl: "https://cdn.ifateam.dev/King%20of%20Vietnamese.mp4",
    viewUrl:
      "https://play.google.com/store/apps/details?id=com.dunghn2201.vuatiengviet_kov",
  },
  {
    title: "Tizi News",
    timeline: "Mar 2021 - Jun 2021",
    description:
      "Channel for buying and selling real estate, jobs, classifieds. Managed and operated by VNCT Investment and Trading Joint Stock Company.",
    tags: ["React", "Next.js", "MongoDB", "Tailwind"],
    imageUrl: tiziImg,
    videoUrl: "",
    viewUrl: "",
  },
  {
    title: "Task Management",
    timeline: "Sep 2021 - Oct 2021",
    description:
      "A Task Management App will help users easily manage their daily tasks, ensuring they don't miss any important assignments.",
    tags: ["iOS", "SwiftUI", "Github Action", "CoreData"],
    imageUrl: taskManagementImg,
    videoUrl: "",
    viewUrl: "",
  },
  {
    title: "ColorNote",
    timeline: "Aug 2021 - Oct 2021",
    description:
      "ColorNote is a simple yet powerful note-taking application that allows users to efficiently jot down and organize information.",
    tags: ["Android", "Kotlin", "Firebase"],
    imageUrl: colorNoteImg,
    videoUrl: "",
    viewUrl: "",
  },
] as const;

// ---------------------------------------------------------------------------
// Tech Stack & Capabilities
// ---------------------------------------------------------------------------

export type CapabilityGroup = {
  id: string;
  title: string;
  blurb: string;
  items: { name: string }[];
};

export const capabilityGroupEntries = [
  { id: "frontend" },
  { id: "backend" },
  { id: "design" },
] as const;

export type CapabilityGroupId = (typeof capabilityGroupEntries)[number]["id"];

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Native",
    blurb: "Pixel-perfect interfaces and native apps that feel instant.",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Vue" },
      { name: "TypeScript" },
      { name: "Kotlin" },
      { name: "Swift" },
      { name: "KMP" },
      { name: "Flutter" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Cloud",
    blurb: "Scalable APIs and infrastructure that survive launch day.",
    items: [
      { name: "Node.js" },
      { name: "NestJS" },
      { name: "Spring" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Supabase" },
      { name: "Firebase" },
      { name: "Cloudflare" },
      { name: "Vercel" },
      { name: "GraphQL" },
    ],
  },
  {
    id: "design",
    title: "Design & Motion",
    blurb: "Craft, motion and brand systems that ship with the code.",
    items: [
      { name: "Figma" },
      { name: "Design Systems" },
      { name: "Framer Motion" },
      { name: "Lottie" },
      { name: "Motion Layout" },
      { name: "Brand & Identity" },
      { name: "Accessibility" },
      { name: "Performance" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Site meta / socials
// ---------------------------------------------------------------------------

export const siteMeta = {
  name: "IFA Team",
  email: "hi@ifateam.dev",
  stores: [
    {
      label: "Google Play",
      href: "https://play.google.com/store/apps/dev?id=5238090906090965084",
    },
    {
      label: "App Store",
      href: "https://apps.apple.com/us/developer/le-duc-thang/id1854295627",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/IFA-AP-01" },
    { label: "Discord", href: "https://discord.gg/DaeSfrkfnS" },
  ],
} as const;
