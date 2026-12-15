import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "IFA Team — Product Studio",
    description:
      "IFA Team builds web, mobile and edge software that ships — from real-time voice translation to globally-cached asset delivery.",
    keywords: [
      "IFA Team",
      "product studio",
      "app development",
      "web development",
      "mobile development",
    ],
    subOrgDescription: "IFA Team's Android app studio.",
  },
  languageSwitcher: {
    ariaLabel: "Language switcher",
  },
  nav: {
    ariaLabel: "Main navigation",
    brandAriaLabel: "IFA Team - home",
    hireUs: "Hire us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    items: {
      home: "Home",
      projects: "Projects",
      reviews: "Reviews",
      stack: "Stack",
      contact: "Contact",
    },
  },
  hero: {
    availabilityLabel: "Available for new projects",
    availabilityPeriod: "Q4 2026",
    headingLine1: "We are IFA Team.",
    headingLine2: "We build products that ship.",
    subtitle:
      "A product studio crafting web, mobile and edge infrastructure — from real-time voice translation to globally-cached asset delivery.",
    primaryCta: "Start a project",
    secondaryCta: "View work",
    findUsOn: "Find us on",
    stats: {
      projects: "Projects launched",
      apps: "Apps on the stores",
      years: "Years shipping",
      retention: "Client retention",
    },
  },
  projects: {
    eyebrow: "Selected work",
    heading: "Products the community loves",
    subtitle:
      "A selection of shipped work — from real-time voice tooling to publishing infrastructure and edge caching systems.",
    viewProject: "View project",
    status: {
      live: "Live",
      beta: "Beta",
    },
    previewAltSuffix: "preview",
    playVideoPrefix: "Play",
    videoSuffix: "video",
    items: {
      metacam: {
        kicker: "EXIF watermark generator",
        description:
          "Camera app that stamps every shot with your camera's real EXIF data — brand, lens, shutter, ISO and location — into studio-crafted watermark templates. 30+ layouts, batch export, built for photographers who want credit on every frame.",
        tags: ["iOS", "Swift", "EXIF", "Templates"],
      },
      vinlens: {
        kicker: "Teleprompter camera",
        description:
          "Write a hook and script with AI, read it right under the lens, and shoot with live film looks or in Log. A small editor for text, voice-over and reaction video — then export and share. iPhone, iPad and Android.",
        tags: ["iOS", "Android", "Teleprompter", "Log / LUT"],
      },
      "battery-meter": {
        kicker: "Battery health & widgets",
        description:
          "Android battery monitor with real-time health, charging watts, cycle count, temperature and Bluetooth earbuds — plus 17+ Material 3 home-screen widgets. 45,000+ installs on Google Play, no account needed.",
        tags: ["Android", "Kotlin", "Jetpack Compose", "Glance"],
      },
      "simcam-lite": {
        kicker: "Camera for the iOS Simulator",
        description:
          "Free, open-source macOS app that gives the iOS Simulator a working camera. Stream photos, 4K video, QR codes or your Mac webcam into any app — no code changes, no SDK.",
        tags: ["macOS", "Swift", "AVFoundation", "Open Source"],
      },
      "smart-iptv": {
        kicker: "Live TV & VOD player",
        description:
          "Watch live TV, movies and series from your own M3U/M3U8 playlists, Xtream Codes or RTSP streams — with auto subtitles, continue watching, player gestures, picture-in-picture and cast to TV.",
        tags: ["Android", "M3U / Xtream", "Picture-in-Picture", "Cast"],
      },
      snapbyte: {
        kicker: "File & object caching at the edge",
        description:
          "A file & object caching system that helps website owners cut bandwidth costs by caching and offloading large files to a globally distributed edge layer.",
        tags: ["Next.js", "Node.js", "Cloudflare", "Redis"],
      },
      "aio-scanner": {
        kicker: "OCR for Android & iOS",
        description:
          "Transform any document into digital text with our advanced OCR scanner. From business cards to handwritten notes.",
        tags: ["Kotlin", "Swift", "ML Kit", "Firebase"],
      },
      "live-speaker": {
        kicker: "Real-time speech translation",
        description:
          "Real-time speech translation and live captions for macOS meetings — open source, SwiftUI + Gemini Live API.",
        tags: ["Swift", "SwiftUI", "Gemini", "ScreenCaptureKit"],
      },
    },
  },
  testimonials: {
    eyebrow: "Reviews",
    heading: "What clients and users say",
    subtitle: "From teams we build for to people who use our apps every day.",
    prevReview: "Previous review",
    nextReview: "Next review",
    playReviews: "Play reviews",
    pauseReviews: "Pause reviews",
    trackAriaLabel: "Reviews",
    ratedTemplate: "Rated {rating} out of 5",
    goToReviewTemplate: "Go to review {index}",
    items: {
      samfw: {
        quote:
          "IFA Team took Snapbyte from an idea to a working edge caching product. Communication was clear, releases landed on time, and they handled the infrastructure details so we could focus on our customers.",
        role: "Client, Snapbyte",
      },
      "battery-dany": {
        quote:
          "perfect app. monitors all battery levels with no ads, no fees, and a stylish UI!",
        role: "Google Play review",
      },
      "khanh-pluto": {
        quote:
          "Live Speaker gives us real-time translated captions right inside our meetings. The team understood exactly what we needed and shipped a polished, reliable macOS app quickly.",
        role: "Client, Live Speaker",
      },
      "battery-rayan": {
        quote:
          "This one of those apps you don't know I need until u actually use it. props to Dev for the really nice ui ....🙌🙌",
        role: "Google Play review",
      },
      "battery-abdessamad": {
        quote: "nice ui, all essential information, and no ads great job 🥰",
        role: "Google Play review",
      },
      "battery-lyra": {
        quote:
          "This is exactly what I was looking for! A like-stock widget that looks good and doesn't have ads or some other complication.",
        role: "Google Play review",
      },
      "battery-howard": {
        quote:
          "Just installed it, like it so far! … Anyway, thanks for the useful app!",
        role: "Google Play review",
      },
      "battery-tim": {
        quote: "informational, responsive, helpful, simple, no nonsense",
        role: "Google Play review",
      },
    },
  },
  capabilities: {
    eyebrow: "What we do",
    heading: "Your full-stack product team",
    subtitle:
      "One team covering the full stack — interfaces, infrastructure and the design craft that ties them together.",
    groups: {
      frontend: {
        title: "Frontend & Native",
        blurb: "Pixel-perfect interfaces and native apps that feel instant.",
        items: [
          "React",
          "Next.js",
          "Vue",
          "TypeScript",
          "Kotlin",
          "Swift",
          "KMP",
          "Flutter",
        ],
      },
      backend: {
        title: "Backend & Cloud",
        blurb: "Scalable APIs and infrastructure that survive launch day.",
        items: [
          "Node.js",
          "NestJS",
          "Spring",
          "PostgreSQL",
          "MongoDB",
          "Supabase",
          "Firebase",
          "Cloudflare",
          "Vercel",
          "GraphQL",
        ],
      },
      design: {
        title: "Design & Motion",
        blurb: "Craft, motion and brand systems that ship with the code.",
        items: [
          "Figma",
          "Design Systems",
          "Framer Motion",
          "Lottie",
          "Motion Layout",
          "Brand & Identity",
          "Accessibility",
          "Performance",
        ],
      },
    },
  },
  contact: {
    eyebrow: "Contact",
    headingLine1: "Got a project?",
    headingLine2: "We have the skills to make it happen.",
    subtitle:
      "Tell us about the product, the timeline and the platform. We reply to every serious enquiry.",
    form: {
      messageLabel: "Your message",
      messagePlaceholder: "Tell us what you're building and how we can help.",
      emailLabel: "Your email",
      emailPlaceholder: "name@company.com",
      submitButton: "Send message",
      recaptchaError: "reCAPTCHA is not ready. Please try again later.",
      submissionError: "An error occurred while sending the email.",
      submissionSuccess: "Email sent successfully!",
      invalidEmail: "Invalid sender email",
      invalidMessage: "Invalid message",
      invalidRecaptcha: "Invalid or missing reCAPTCHA token",
    },
  },
  footer: {
    tagline: "A product studio building web, mobile and edge software that ships.",
    navigateHeading: "Navigate",
    findUsHeading: "Find us",
    contactHeading: "Contact",
    availabilityNote: "Available for new projects this quarter.",
    allRightsReserved: "All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    videoAriaLabel: "MetaCam photos with EXIF frames hanging on a string",
  },
  scrollToTop: {
    ariaLabel: "Scroll to top",
  },
  notFound: {
    eyebrow: "Error 404",
    heading: "Page not found",
    description:
      "The page you're looking for doesn't exist or has been moved.",
    backHome: "Back home",
  },
};
