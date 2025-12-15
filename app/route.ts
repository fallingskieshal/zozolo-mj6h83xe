import { redirect } from "next/navigation";
import { userAgent } from "next/server";

function getBrowserSlug(browser: string) {
  let slug: string | null = null;
  if (browser === "Chrome") {
    slug = "chrome";
  } else if (browser === "Opera") {
    slug = "opera";
  } else if (browser === "Edge") {
    slug = "edge";
  } else {
    slug = "chrome";
  }
  return slug;
}

export async function GET(request: Request) {
  const {
    browser: { name },
  } = userAgent(request);

  const slug = getBrowserSlug(name ?? "");

  console.log(name, slug);

  const url = new URL(request.url);
  const uuid = url.searchParams.get("uuid");

  redirect(`/browser/${slug}?uuid=${uuid}`);
}
