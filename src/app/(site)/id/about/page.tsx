import { AboutPage } from "@/site/about";
import { pageMeta } from "@/site/meta";

export const metadata = pageMeta("id", "/about", "Tentang", "Tentang Haris Yunanda, full stack developer dan peminat AI di Medan, Indonesia.");

export default function Page() {
  return <AboutPage lang="id" />;
}
