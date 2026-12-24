import { PostDetailPage, postMetadata } from "@/site/post-detail";

// Navigation waits for the data: the whole page depends on the slug.
export const instant = false;

type Props = PageProps<"/id/blog/[slug]">;

export const generateMetadata = ({ params }: Props) => postMetadata("id", params);

export default function Page({ params }: Props) {
  return <PostDetailPage lang="id" params={params} />;
}
