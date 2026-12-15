import type { BuilderContent } from "@builder.io/sdk";

export async function fetchBuilderContent(
  model: string,
  urlPath: string
): Promise<BuilderContent | undefined> {
  const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY;
  if (!apiKey) return undefined;

  const res = await fetch(
    `https://cdn.builder.io/api/v3/content/${model}?apiKey=${apiKey}&userAttributes.urlPath=${encodeURIComponent(urlPath)}&limit=1`,
    { cache: "no-store" }
  );

  if (!res.ok) return undefined;

  const data = (await res.json()) as { results?: BuilderContent[] };
  return data.results?.[0];
}
