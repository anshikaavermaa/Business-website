import React, { useState } from 'react';

interface ArtworkImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  titleFallback?: string;
}

export const ArtworkImage: React.FC<ArtworkImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  loading = 'lazy',
  titleFallback,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#e2d9d1] text-[#121212] border border-[#121212]/15"
        role="img"
        aria-label={alt}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-50"
        >
          <rect x="4" y="4" width="24" height="24" stroke="currentColor" strokeWidth="1" />
          <path d="M4 22L11 15L17 21L21 17L28 24" stroke="currentColor" strokeWidth="1" />
          <circle cx="21" cy="11" r="2" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-editorial italic text-lg leading-snug">
          {titleFallback || alt}
        </span>
        <span className="font-archival text-[11px] uppercase tracking-[0.12em] opacity-60 mt-1">
          Vesavar Archive Plate
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
};
