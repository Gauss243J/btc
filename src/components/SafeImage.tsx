"use client";

import { useState } from "react";

/**
 * <img> simple (compatible export statique) avec repli élégant
 * si l'image ne charge pas.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 ${className}`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(251,197,49,.08) 0 12px, transparent 12px 24px), linear-gradient(135deg, #17389b, #0a1836)",
        }}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
