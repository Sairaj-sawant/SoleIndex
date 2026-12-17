import React, { useState } from 'react';

interface ShoeMediaProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  angleMode?: 'lateral' | 'profile-zoom' | 'sole-focus';
}

export const ShoeMedia: React.FC<ShoeMediaProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'Footwear Studio Frame',
  angleMode = 'lateral',
}) => {
  const [hasError, setHasError] = useState(false);

  const angleTransform =
    angleMode === 'profile-zoom'
      ? 'scale-110 -translate-x-2'
      : angleMode === 'sole-focus'
        ? 'scale-115 translate-y-2'
        : 'scale-100';

  return (
    <div
      className={`relative overflow-hidden bg-[#171615] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-out ${angleTransform} ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1B19] via-[#141312] to-[#231B15] p-6 text-center">
          <svg
            viewBox="0 0 120 56"
            className="mb-3 h-12 w-24 text-[#9E978E]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <path d="M12 39 C18 39, 25 26, 36 22 C47 18, 56 14, 63 14 C69 14, 77 25, 92 29 C104 32, 110 34, 110 40 C110 44, 105 46, 98 46 L18 46 C12 46, 10 42, 12 39 Z" />
            <path d="M14 42 L108 42" stroke="#B07B4F" strokeWidth="2" />
          </svg>
          <span className="text-xs font-medium text-[#9E978E]">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
};
