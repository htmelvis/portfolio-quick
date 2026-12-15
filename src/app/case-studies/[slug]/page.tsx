import { RenderBuilderContent } from "@/components/builder";
import { fetchBuilderContent } from "@/lib/builder-fetch";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const content = await fetchBuilderContent(
    "case-study",
    `/case-studies/${slug}`
  );
  return <RenderBuilderContent content={content} model="case-study" />;
}
