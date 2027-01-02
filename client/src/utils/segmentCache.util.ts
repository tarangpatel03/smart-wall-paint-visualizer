import type { Segment } from "@/types";

// Analysed photos kept in the browser; change the version when the model changes.
// shortcut: no eviction of our own, the browser manages the storage.
const CACHE_NAME = "segments-v1";
const META_HEADER = "X-Segments";

const getKey = (imageUrl: string) =>
  `/segments/${encodeURIComponent(imageUrl)}`;

// Masks are mostly flat, so gzip shrinks them a lot.
export const writeSegments = async (imageUrl: string, segments: Segment[]) => {
  try {
    const meta = segments.map(({ label, width, height }) => ({
      label,
      width,
      height,
    }));
    const masks = new Blob(segments.map(({ mask }) => new Uint8Array(mask)))
      .stream()
      .pipeThrough(new CompressionStream("gzip"));
    const body = await new Response(masks).blob();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(
      getKey(imageUrl),
      new Response(body, { headers: { [META_HEADER]: JSON.stringify(meta) } }),
    );
  } catch {
    // No storage (private window, full disk): the photo is analysed again next time.
  }
};

export const readSegments = async (
  imageUrl: string,
): Promise<Segment[] | null> => {
  try {
    const cache = await caches.open(CACHE_NAME);
    const saved = await cache.match(getKey(imageUrl));
    if (!saved?.body) return null;
    const meta: Omit<Segment, "mask">[] = JSON.parse(
      saved.headers.get(META_HEADER) ?? "",
    );
    const buffer = await new Response(
      saved.body.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
    let offset = 0;
    return meta.map((segment) => {
      const size = segment.width * segment.height;
      const mask = new Uint8ClampedArray(buffer, offset, size);
      offset += size;
      return { ...segment, mask };
    });
  } catch {
    return null;
  }
};
