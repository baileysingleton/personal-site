import Link from "next/link";
import { getAlbums } from "@/lib/albums";

export default function GalleryPage() {
  const albums = getAlbums();

  return (
    <section>
      <h1 className="text-3xl font-semibold">Gallery</h1>
      <p className="mt-2 text-neutral-600">
        Choose an album to view photos.
      </p>

      {albums.length === 0 ? (
        <p className="mt-8 text-neutral-500">
          No albums yet. Add folders with images in <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm">public/albums</code>.
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((album) => (
            <li key={album.slug}>
              <Link
                href={`/gallery/${album.slug}`}
                className="block overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:border-neutral-300 hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
                  {album.firstImage ? (
                    <img
                      src={`/albums/${encodeURIComponent(album.name)}/${encodeURIComponent(album.firstImage)}`}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="p-4">
                  <h2 className="font-semibold text-neutral-900">{album.name}</h2>
                  <p className="mt-1 text-sm text-neutral-500">
                    {album.imageCount} {album.imageCount === 1 ? "photo" : "photos"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
