import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.{jpg,jpeg,png,webp}", { eager: true });

export const photoFile = (name: string) => {
  const file = files[`../assets/photos/${name}`];
  if (!file) throw new Error(`Photo "${name}" is not in src/assets/photos. Add the file, or correct its name in src/data/site.ts.`);
  return file.default;
};

/* ratio = height / width. Leave it out to keep the photo's own shape. */
export const photoSet = async (name: string, widths: number[], ratio?: number) => {
  const src = photoFile(name);
  const widest = ratio ? Math.min(src.width, Math.floor(src.height / ratio)) : src.width;
  const sizes = [...new Set(widths.map(w => Math.min(w, widest)))];
  const made = await Promise.all(sizes.map(width => getImage({ src, width, format: "webp", quality: 72, ...(ratio && { height: Math.round(width * ratio), fit: "cover" }) })));
  return { src: made[Math.min(2, made.length - 1)].src, srcset: made.map((m, i) => `${m.src} ${sizes[i]}w`).join(", ") };
};

export const WIDTHS = [240, 480, 800, 1200, 2000];
