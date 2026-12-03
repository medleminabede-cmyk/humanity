import { useState } from 'react';

/** Lazy-loaded image with a visual fallback when the file cannot be loaded. */
export function Image({ name, alt }: { name: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={`images/${name}.svg`}
      alt={alt}
      loading="lazy"
      width={640}
      height={360}
      className={failed ? 'img-error' : undefined}
      onError={() => setFailed(true)}
    />
  );
}
