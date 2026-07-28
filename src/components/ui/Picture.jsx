import React from 'react';
import { cn } from '../../utils/cn';

export function Picture({ src, alt, className, loading = 'lazy', ...props }) {
  // src is expected to be like "/images/hero_living_room.png"
  const getNextGenPaths = (originalSrc) => {
    if (!originalSrc) return { avif: '', webp: '' };
    const base = originalSrc.substring(0, originalSrc.lastIndexOf('.'));
    return {
      avif: `${base}.avif`,
      webp: `${base}.webp`,
    };
  };

  const { avif, webp } = getNextGenPaths(src);

  return (
    <picture>
      <source srcSet={avif} type="image/avif" />
      <source srcSet={webp} type="image/webp" />
      <img 
        src={src} 
        alt={alt} 
        className={cn("w-full h-full object-cover", className)}
        loading={loading}
        {...props} 
      />
    </picture>
  );
}
