"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/types";

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const show = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <li key={photo.caption}>
            <figure className="group overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-ink/5">
              <button
                type="button"
                onClick={() => show(i)}
                className="block w-full overflow-hidden"
                aria-label={`View larger: ${photo.caption}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                />
              </button>
              <figcaption className="p-3 text-sm text-zinc-700">{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto max-h-[90vh] w-[min(1100px,92vw)] bg-transparent p-0 outline-none backdrop:bg-ink/85"
        aria-label="Photo viewer"
      >
        {current && (
          <figure className="relative">
            <Image
              src={current.src}
              alt={current.alt}
              className="max-h-[80vh] w-full rounded-sm object-contain"
              sizes="92vw"
            />
            <figcaption className="mt-3 text-center text-white">
              {current.caption}{" "}
              <span className="text-silver">
                ({(index ?? 0) + 1}/{photos.length})
              </span>
            </figcaption>
            <div className="absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between">
              <LightboxButton label="Previous photo" onClick={() => step(-1)}>
                ‹
              </LightboxButton>
              <LightboxButton label="Next photo" onClick={() => step(1)}>
                ›
              </LightboxButton>
            </div>
            <form method="dialog" className="absolute top-2 right-2">
              <LightboxButton label="Close" type="submit">
                ×
              </LightboxButton>
            </form>
          </figure>
        )}
      </dialog>
    </>
  );
}

function LightboxButton({
  label,
  children,
  onClick,
  type = "button",
}: {
  label: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      aria-label={label}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full bg-ink/70 text-3xl leading-none text-white hover:bg-midnight"
    >
      {children}
    </button>
  );
}
