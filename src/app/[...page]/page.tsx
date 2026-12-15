import { RenderBuilderContent } from "../../components/builder";
import { fetchBuilderContent } from "@/lib/builder-fetch";

interface PageProps {
  params: Promise<{
    page: string[];
  }>;
}

export default async function Page(props: PageProps) {
  const urlPath = "/" + ((await props?.params)?.page?.join("/") || "");
  const content = await fetchBuilderContent("page", urlPath);
  return <RenderBuilderContent content={content} model="page" />;
}
