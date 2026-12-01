import Hero from "@/components/section/hero";
import FeaturedProjects from "@/components/section/featured-projects";
import Testimonials from "@/components/section/testimonials";
import Capabilities from "@/components/section/capabilities";
import Contact from "@/components/section/contact";
import { siteMeta } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { localeMeta, siteUrl, type Locale } from "@/lib/i18n/config";

const googlePlay = siteMeta.stores.find((s) => s.label === "Google Play")!;
const appStore = siteMeta.stores.find((s) => s.label === "App Store")!;
const github = siteMeta.socials.find((s) => s.label === "GitHub")!;

export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pagePath = localeMeta[locale].path;
  const pageUrl = pagePath === "/" ? siteUrl : `${siteUrl}${pagePath}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteMeta.name,
        alternateName: ["IFA", "ifateam.dev"],
        url: pageUrl,
        inLanguage: locale,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteMeta.name,
        url: siteUrl,
        logo: `${siteUrl}/ifaLogo.webp`,
        email: siteMeta.email,
        sameAs: [github.href, appStore.href],
        subOrganization: {
          "@type": "Organization",
          name: "Dotsdev",
          description: dict.meta.subOrgDescription,
          sameAs: [googlePlay.href],
        },
      },
    ],
  };

  return (
    <main lang={locale} className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <FeaturedProjects />
      <Testimonials />
      <Capabilities />
      <Contact />
    </main>
  );
}
