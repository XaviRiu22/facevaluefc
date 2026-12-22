"use client";

import { useEffect, useRef, useState } from "react";

export function SafeImage({
  src,
  alt,
  className,
  eager = false,
  kind = "stadium",
  width,
  height,
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  kind?: "crest" | "stadium";
  width?: number;
  height?: number;
  /** Rendered width, used to pick between the 640px and 1280px stadium files. */
  sizes?: string;
}) {
  const fallback = kind === "crest" ? "/crest-fallback.svg" : "/stadium-fallback.svg";
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // An image can fail before React attaches onError to the static HTML.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.currentSrc && img.naturalWidth === 0) setFailed(true);
  }, []);

  const resolved = !src || failed ? fallback : src;
  const resolvedWidth = width ?? (kind === "crest" ? 48 : 1600);
  const resolvedHeight = height ?? (kind === "crest" ? 48 : 900);

  const srcSet =
    kind === "stadium" && resolved.endsWith("-1280.webp")
      ? `${resolved.replace("-1280.webp", "-640.webp")} 640w, ${resolved} 1280w`
      : undefined;

  return (
    <img
      ref={imgRef}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      src={resolved}
      alt={alt}
      className={className}
      width={resolvedWidth}
      height={resolvedHeight}
      referrerPolicy="no-referrer"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
