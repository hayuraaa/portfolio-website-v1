import { ExplorePage } from "@/site/explore";
import { pageMeta } from "@/site/meta";

export const metadata = pageMeta("en", "/explore", "Explore", "Writing, certificates and travel photos by Haris Yunanda.");

export default function Page() {
  return <ExplorePage lang="en" />;
}
