import { PreloadFiles } from "@/components/PreloadFiles";

/**
 * Makes a product site open faster from its page here. Our product apps are
 * single-page apps that show nothing until their main script has loaded, so we
 * ask the browser to download that script and stylesheet in idle time, before
 * the visitor clicks. The files are read from the live app because their names
 * change with every release.
 */
async function findAssets(origin: string): Promise<string[]> {
  try {
    const res = await fetch(origin, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];
    const html = await res.text();
    return Array.from(html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+\.(?:js|css))"/g), ([, path]) => new URL(path, origin))
      .filter((asset) => asset.origin === origin) // the app's own files, never third parties
      .slice(0, 4)
      .map((asset) => asset.href);
  } catch {
    return []; // A slow or unavailable product must never affect our own page.
  }
}

export async function ProductPreload({ url }: { url: string }) {
  const { origin } = new URL(url);
  return (
    <>
      <link rel="preconnect" href={origin} />
      <PreloadFiles hrefs={await findAssets(origin)} />
    </>
  );
}
