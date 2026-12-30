import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

export const runtime = "nodejs";

/**
 * Serves a resized WebP copy of an event photo. The originals are camera files
 * of up to 26 MB, far too large for a gallery grid.
 *   /api/events/image?src=<blob url>&w=640
 * Only our own upload folder and a few widths are allowed, so this can't be
 * used to fetch other addresses or to generate endless sizes.
 */
const ALLOWED_HOST = "marketingstorein.blob.core.windows.net";
const ALLOWED_PATH = "/devopstrio/uploads/";
const WIDTHS = new Set([640, 1600]);
const MAX_SOURCE_BYTES = 40 * 1024 * 1024;
const CACHE_DIR = path.join(tmpdir(), "devopstrio-event-images");

const inFlight = new Map<string, Promise<Buffer>>();

async function resize(src: string, width: number, file: string): Promise<Buffer> {
  const res = await fetch(src, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Source returned ${res.status}`);
  if (Number(res.headers.get("content-length") || 0) > MAX_SOURCE_BYTES) {
    throw new Error("Source image is too large");
  }
  const output = await sharp(Buffer.from(await res.arrayBuffer()))
    .rotate() // apply the camera's orientation before the metadata is dropped
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer();
  await mkdir(CACHE_DIR, { recursive: true })
    .then(() => writeFile(file, output))
    .catch(() => {}); // the cache is only an optimisation
  return output;
}

export async function GET(req: NextRequest) {
  const width = Number(req.nextUrl.searchParams.get("w"));
  let src: URL;
  try {
    src = new URL(req.nextUrl.searchParams.get("src") || "");
  } catch {
    return NextResponse.json({ error: "Invalid image" }, { status: 400 });
  }
  if (
    src.protocol !== "https:" ||
    src.host !== ALLOWED_HOST ||
    !src.pathname.startsWith(ALLOWED_PATH) ||
    !WIDTHS.has(width)
  ) {
    return NextResponse.json({ error: "Invalid image" }, { status: 400 });
  }

  const source = `${src.origin}${src.pathname}`;
  const key = createHash("sha256").update(`${source}|${width}`).digest("hex");
  const file = path.join(CACHE_DIR, `${key}.webp`);

  try {
    let body: Buffer | null = await readFile(file).catch(() => null);
    if (!body) {
      let job = inFlight.get(key);
      if (!job) {
        job = resize(source, width, file).finally(() => inFlight.delete(key));
        inFlight.set(key, job);
      }
      body = await job;
    }
    return new NextResponse(new Uint8Array(body), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Event image resize failed:", error);
    // Fall back to the original so the photo still shows.
    return NextResponse.redirect(source, 302);
  }
}
