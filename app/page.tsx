import HomePage from "@/components/home-page";
import { buildHomeMetadata } from "@/lib/i18n";

export const metadata = buildHomeMetadata("en");

export default function Home() {
  return <HomePage locale="en" />;
}
