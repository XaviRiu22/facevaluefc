"use client";

import { useState } from "react";

export function SafeImage({
  src,
  alt,
  className,
  eager = false,
  kind = "stadium",
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  kind?: "crest" | "stadium";
  width?: number;
  height?: number;
}) {
  const fallback = kind === "crest" ? "/crest-fallback.svg" : "/stadium-fallback.svg";
  const [failed, setFailed] = useState(false);
  const resolved = !src || failed ? fallback : src;
  const resolvedWidth = width ?? (kind === "crest" ? 48 : 1600);
  const resolvedHeight = height ?? (kind === "crest" ? 48 : 900);

  return (
    <img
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
