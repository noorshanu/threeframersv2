"use client";

import { useEffect, useRef, useState } from "react";

type VideoEmbedProps = {
  src: string;
  aspectRatio?: "16/9" | "9/16";
  title?: string;
};

function isCloudinaryVideo(src: string) {
  return src.includes("res.cloudinary.com") && src.includes("/video/upload/");
}

function isNearViewport(node: HTMLElement, margin = 200) {
  const rect = node.getBoundingClientRect();
  return rect.top < window.innerHeight + margin && rect.bottom > -margin;
}

export function VideoEmbed({
  src,
  aspectRatio = "16/9",
  title = "Thr33 Frames portfolio video",
}: VideoEmbedProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const useNativeVideo = isCloudinaryVideo(src);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || shouldLoad) return;

    const markLoad = () => setShouldLoad(true);

    if (isNearViewport(node)) {
      markLoad();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          markLoad();
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );

    observer.observe(node);

    const onScroll = () => {
      if (isNearViewport(node)) {
        markLoad();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [shouldLoad]);

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-hidden rounded-xl bg-black"
      style={{ aspectRatio }}
    >
      {shouldLoad ? (
        useNativeVideo ? (
          <video
            src={src}
            title={title}
            className="absolute inset-0 h-full w-full object-cover"
            playsInline
            muted
            loop
            autoPlay
            controls
            preload="metadata"
          />
        ) : (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            referrerPolicy="origin"
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
            className="absolute inset-0 h-full w-full border-0"
          />
        )
      ) : (
        <div
          className="absolute inset-0 animate-pulse bg-neutral-dark"
          aria-hidden
        />
      )}
    </div>
  );
}