import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Toaster } from "react-hot-toast";
import ActiveSectionContextProvider from "@/context/active-section-context";
import { LocaleProvider } from "@/context/locale-context";
import SiteLayout from "@/components/site-layout";
import ScrollToTop from "@/components/scroll-to-top";
import { bodyFont } from "@/lib/fonts";
import { en } from "@/lib/i18n/dictionaries/en";

const title = en.meta.title;
const description = en.meta.description;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ifateam.dev"),
  title: {
    default: title,
    template: "%s | IFA Team",
  },
  description,
  keywords: en.meta.keywords,
  openGraph: {
    title: { default: title, template: "%s | IFA Team" },
    description,
    images: ["https://cdn.ifateam.dev/thumnail-ifa.jpg"],
    siteName: title,
    locale: "en",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF5EE",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable}`}
    >
      <body className="bg-canvas font-body text-ink antialiased">
        <LocaleProvider>
          <ActiveSectionContextProvider>
            <SiteLayout>{children}</SiteLayout>
            <Toaster position="top-right" />
            <ScrollToTop />
          </ActiveSectionContextProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
