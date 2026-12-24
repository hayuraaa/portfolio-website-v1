import type { Metadata } from "next";

// The previous site, kept for reference. Same content as the current one, so search engines skip it.
export const metadata: Metadata = {
  title: { default: "Haris Yunanda (v2)", template: "%s · Haris Yunanda (v2)" },
  robots: { index: false },
};

export default function V2Layout({ children }: LayoutProps<"/v2">) {
  return children;
}
