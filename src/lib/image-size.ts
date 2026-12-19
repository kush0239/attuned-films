import fs from "node:fs";
import path from "node:path";

/**
 * Reads width/height from a JPEG or PNG in /public at build time.
 * Lets galleries size themselves from whatever files are in the folder.
 */
export function imageSize(publicPath: string): { width: number; height: number } {
  const file = path.join(process.cwd(), "public", publicPath);
  const buf = fs.readFileSync(file);
  // PNG
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG: walk the segments to the first SOFn marker
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error(`Can't read image size: ${publicPath}`);
}

/** Sorted image files in a /public folder (empty if the folder doesn't exist). */
export function listImages(publicDir: string): string[] {
  const dir = path.join(process.cwd(), "public", publicDir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `${publicDir}/${f}`);
}
