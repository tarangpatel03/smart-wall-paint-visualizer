import { ImageOff } from "lucide-react";
import { useState } from "react";

export interface FallbackImageProps {
  src: string;
  alt: string;
  className: string;
  loading?: "lazy";
}

// An image that shows a placeholder of the same size when it cannot load.
export const FallbackImage = ({
  src,
  alt,
  className,
  loading,
}: FallbackImageProps) => {
  // The failed address, so a new one is tried again.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src)
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={`flex flex-col items-center justify-center gap-1 bg-linen text-body-sm text-ink-soft ${className}`}
      >
        <ImageOff aria-hidden className="size-6" />
        Picture unavailable
      </span>
    );

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
};
