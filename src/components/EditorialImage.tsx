import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E3E2DA] ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#ECEBE4] to-[#DCDAD0] text-[#666666]">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-8 h-8 mb-3 opacity-60"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="26" height="26" rx="4" stroke="#111111" strokeWidth="1.5" />
            <path d="M8 21L14 15L18 19L24 13" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="text-xs font-medium text-[#111111]/70 max-w-[22ch]">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
