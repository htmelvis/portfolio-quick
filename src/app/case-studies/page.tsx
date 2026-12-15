import { RenderBuilderContent } from "@/components/builder";
import { fetchBuilderContent } from "@/lib/builder-fetch";

export default async function CaseStudiesIndexPage() {
  const content = await fetchBuilderContent("page", "/case-studies");
  return <RenderBuilderContent content={content} model="page" />;
}
