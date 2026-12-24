import { HomePage } from "@/site/home";
import { pageMeta } from "@/site/meta";

export const metadata = pageMeta("en", "/", undefined, undefined);

export default function Page() {
  return <HomePage lang="en" />;
}
