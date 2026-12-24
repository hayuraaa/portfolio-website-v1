import { HomePage } from "@/site/home";
import { pageMeta } from "@/site/meta";

export const metadata = pageMeta("id", "/", undefined, "Full stack developer dan peminat machine learning di Medan, Indonesia.");

export default function Page() {
  return <HomePage lang="id" />;
}
