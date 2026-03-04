import Link from "next/link";
import { notFound } from "next/navigation";
import { getAlbumBySlug } from "@/lib/albums";
import { AlbumPhotoGrid } from "@/app/gallery/AlbumPhotoGrid";

type Props = {
  params: Promise<{ albumSlug: string }>;
};

export default async function AlbumPage({ params }: Props) {
  const { albumSlug } = await params;
  const album = getAlbumBySlug(albumSlug);
  if (!album) notFound();

  return (
    <section>
      <div className="mb-6 flex items-center gap-4">
        <Link
          href="/gallery"
          className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
        >
          ← Gallery
        </Link>
        <h1 className="text-2xl font-semibold text-neutral-900">{album.name}</h1>
      </div>
      <AlbumPhotoGrid
        albumName={album.name}
        images={album.images}
      />
    </section>
  );
}
