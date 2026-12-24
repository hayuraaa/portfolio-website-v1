import { WorkDetailPage, workMetadata } from "@/site/work-detail";

// Navigation waits for the data: the whole page depends on the slug.
export const instant = false;

type Props = PageProps<"/id/work/[slug]">;

export const generateMetadata = ({ params }: Props) => workMetadata("id", params);

export default function Page({ params }: Props) {
  return <WorkDetailPage lang="id" params={params} />;
}
