import { RenderBuilderContent } from "@/components/builder";
import { fetchBuilderContent } from "@/lib/builder-fetch";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const content = await fetchBuilderContent("blog-post", `/blog/${slug}`);
  return <RenderBuilderContent content={content} model="blog-post" />;
}
