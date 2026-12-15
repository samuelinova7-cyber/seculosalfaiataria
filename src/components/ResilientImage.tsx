import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Séculos Alfaiataria',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17171A] via-[#111113] to-[#0B0B0C] border border-white/10 p-6 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C5A059]"
        >
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" />
          <path
            d="M14 26L20 12L26 26M16.5 21.5H23.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-display text-lg text-[#F4F1EA]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#A69F91]">Curitiba · Men’s Club</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
