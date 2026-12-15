import { RenderBuilderContent } from "../components/builder";
import { fetchBuilderContent } from "@/lib/builder-fetch";

export default async function Page() {
  const content = await fetchBuilderContent("page", "/");
  return <RenderBuilderContent content={content} model="page" />;
}
