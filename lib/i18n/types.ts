import type {
  CapabilityGroupId,
  HeroStatId,
  ProjectSlug,
  ProjectStatus,
  TestimonialId,
} from "@/lib/data";
import type { SectionName } from "@/lib/types";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    subOrgDescription: string;
  };
  languageSwitcher: {
    ariaLabel: string;
  };
  nav: {
    ariaLabel: string;
    brandAriaLabel: string;
    hireUs: string;
    openMenu: string;
    closeMenu: string;
    items: Record<SectionName, string>;
  };
  hero: {
    availabilityLabel: string;
    availabilityPeriod: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    findUsOn: string;
    stats: Record<HeroStatId, string>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewProject: string;
    status: Record<ProjectStatus, string>;
    previewAltSuffix: string;
    playVideoPrefix: string;
    videoSuffix: string;
    items: Record<
      ProjectSlug,
      {
        kicker: string;
        description: string;
        tags: readonly string[];
      }
    >;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    prevReview: string;
    nextReview: string;
    playReviews: string;
    pauseReviews: string;
    trackAriaLabel: string;
    ratedTemplate: string;
    goToReviewTemplate: string;
    items: Record<
      TestimonialId,
      {
        quote: string;
        role: string;
      }
    >;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    groups: Record<
      CapabilityGroupId,
      {
        title: string;
        blurb: string;
        items: readonly string[];
      }
    >;
  };
  contact: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    form: {
      messageLabel: string;
      messagePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      submitButton: string;
      recaptchaError: string;
      submissionError: string;
      submissionSuccess: string;
      invalidEmail: string;
      invalidMessage: string;
      invalidRecaptcha: string;
    };
  };
  footer: {
    tagline: string;
    navigateHeading: string;
    findUsHeading: string;
    contactHeading: string;
    availabilityNote: string;
    allRightsReserved: string;
    privacyPolicy: string;
    termsOfService: string;
    videoAriaLabel: string;
  };
  scrollToTop: {
    ariaLabel: string;
  };
  notFound: {
    eyebrow: string;
    heading: string;
    description: string;
    backHome: string;
  };
}
