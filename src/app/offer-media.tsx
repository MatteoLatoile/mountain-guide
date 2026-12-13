"use client";

import { useEffect, useRef, useState } from "react";

type ImageState = "loading" | "ready" | "error";

/** Maintains the card's exact geometry while a photo is loading. */
export default function OfferMedia({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const image = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<ImageState>("loading");

  useEffect(() => {
    const current = image.current;
    if (current?.complete && current.naturalWidth > 0) setStatus("ready");
    else setStatus("loading");
  }, [src]);

  return (
    <div className={`roc-media ${status === "ready" ? "roc-media--ready" : ""}`}>
      {status !== "ready" && (
        <span className="roc-media__skeleton" aria-hidden="true" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={image}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("error")}
      />
      {status === "error" && <span className="roc-media__error">Image indisponible</span>}
    </div>
  );
}