"use client";

import { useEffect, useRef, useState } from "react";

type VideoEmbedProps = {
  src: string;
  aspectRatio?: "16/9" | "9/16";
  title?: string;
};

export function VideoEmbed({
  src,
  aspectRatio = "16/9",
  title = "Thr33 Frames portfolio video",
}: VideoEmbedProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden rounded-xl bg-black"
      style={{ aspectRatio }}
    >
      {shouldLoad ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="origin"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div
          className="absolute inset-0 animate-pulse bg-neutral-dark"
          aria-hidden
        />
      )}
    </div>
  );
}