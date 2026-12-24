import { AboutPage } from "@/site/about";
import { pageMeta } from "@/site/meta";

export const metadata = pageMeta("en", "/about", "About", "About Haris Yunanda, full stack developer and AI enthusiast in Medan, Indonesia.");

export default function Page() {
  return <AboutPage lang="en" />;
}
