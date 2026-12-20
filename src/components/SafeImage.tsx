"use client";

import { useState } from "react";

export function SafeImage({
  src,
  alt,
  className,
  eager = false,
  kind = "stadium",
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  kind?: "crest" | "stadium";
}) {
  const fallback = kind === "crest" ? "/crest-fallback.svg" : "/stadium-fallback.svg";
  const [failed, setFailed] = useState(false);
  const resolved = !src || failed ? fallback : src;

  return (
    <img
      src={resolved}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
