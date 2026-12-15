import { RenderBuilderContent } from "@/components/builder";
import { fetchBuilderContent } from "@/lib/builder-fetch";

export default async function BlogIndexPage() {
  const content = await fetchBuilderContent("page", "/blog");
  return <RenderBuilderContent content={content} model="page" />;
}
