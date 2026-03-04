"use client";

type Props = {
  albumName: string;
  images: string[];
};

export function AlbumPhotoGrid({ albumName, images }: Props) {
  if (images.length === 0) {
    return (
      <p className="text-neutral-500">No photos in this album.</p>
    );
  }

  const baseUrl = `/albums/${encodeURIComponent(albumName)}`;

  return (
    <div className="album-photo-grid">
      {images.map((filename) => (
        <a
          key={filename}
          href={`${baseUrl}/${encodeURIComponent(filename)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="album-photo-grid__item block"
        >
          <img
            src={`${baseUrl}/${encodeURIComponent(filename)}`}
            alt=""
            className="w-full rounded-lg object-cover shadow-sm transition hover:shadow-md"
          />
        </a>
      ))}
    </div>
  );
}
