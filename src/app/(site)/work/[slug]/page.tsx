import { WorkDetailPage, workMetadata } from "@/site/work-detail";

// Navigation waits for the data: the whole page depends on the slug.
export const instant = false;

type Props = PageProps<"/work/[slug]">;

export const generateMetadata = ({ params }: Props) => workMetadata("en", params);

export default function Page({ params }: Props) {
  return <WorkDetailPage lang="en" params={params} />;
}
