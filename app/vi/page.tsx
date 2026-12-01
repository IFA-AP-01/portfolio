import HomePage from "@/components/home-page";
import { buildHomeMetadata } from "@/lib/i18n";

export const metadata = buildHomeMetadata("vi");

export default function VietnameseHome() {
  return <HomePage locale="vi" />;
}
