import { ExplorePage } from "@/site/explore";
import { pageMeta } from "@/site/meta";

export const metadata = pageMeta("id", "/explore", "Jelajah", "Tulisan, sertifikat, dan foto perjalanan Haris Yunanda.");

export default function Page() {
  return <ExplorePage lang="id" />;
}
