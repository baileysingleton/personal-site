import fs from "fs";
import path from "path";

const ALBUMS_DIR = path.join(process.cwd(), "public", "albums");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

function isImageFile(name: string): boolean {
  const ext = path.extname(name).toLowerCase();
  return IMAGE_EXT.has(ext);
}

export type Album = {
  name: string;
  slug: string;
  imageCount: number;
  firstImage: string | null;
};

export type AlbumWithImages = {
  name: string;
  slug: string;
  images: string[];
};

export function getAlbums(): Album[] {
  if (!fs.existsSync(ALBUMS_DIR)) return [];
  const entries = fs.readdirSync(ALBUMS_DIR, { withFileTypes: true });
  const albums: Album[] = [];
  for (const ent of entries) {
    if (!ent.isDirectory() || ent.name.startsWith(".")) continue;
    if (ent.name === "README.md" || ent.name === "README") continue;
    const albumPath = path.join(ALBUMS_DIR, ent.name);
    const files = fs.readdirSync(albumPath);
    const images = files.filter(isImageFile);
    albums.push({
      name: ent.name,
      slug: encodeURIComponent(ent.name),
      imageCount: images.length,
      firstImage: images.length > 0 ? images[0] : null,
    });
  }
  return albums;
}

export function getAlbumBySlug(slug: string): AlbumWithImages | null {
  const name = decodeURIComponent(slug);
  const albumPath = path.join(ALBUMS_DIR, name);
  if (!fs.existsSync(albumPath) || !fs.statSync(albumPath).isDirectory()) {
    return null;
  }
  const files = fs.readdirSync(albumPath);
  const images = files.filter(isImageFile).sort();
  return {
    name,
    slug,
    images,
  };
}
