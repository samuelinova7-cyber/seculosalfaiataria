import React, { useState } from 'react';
import { ResilientImage } from './ResilientImage';

interface ResilientVideoProps {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
}

export const ResilientVideo: React.FC<ResilientVideoProps> = ({
  src,
  poster,
  alt,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <ResilientImage
        src={poster || ''}
        alt={alt}
        fallbackTitle="Séculos Alfaiataria"
        className={className}
      />
    );
  }

  return (
    <video
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={alt}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
