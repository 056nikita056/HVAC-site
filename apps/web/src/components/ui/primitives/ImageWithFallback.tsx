'use client';

import Image, { type ImageProps } from 'next/image';
import { useEffect, useState } from 'react';

interface ImageWithFallbackProps extends Omit<ImageProps, 'src' | 'alt' | 'onError'> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackSrc = '/images/product-placeholder.jpg',
  fill,
  width,
  height,
  sizes,
  ...props
}: ImageWithFallbackProps) {
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setImageSrc(src || fallbackSrc);
  }, [fallbackSrc, src]);

  const handleError = () => {
    if (imageSrc !== fallbackSrc) {
      setImageSrc(fallbackSrc);
    }
  };

  if (fill) {
    return (
      <Image
        src={imageSrc}
        alt={alt}
        className={className}
        fill
        sizes={sizes}
        onError={handleError}
        {...props}
      />
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      className={className}
      width={width ?? 900}
      height={height ?? 900}
      sizes={sizes}
      onError={handleError}
      {...props}
    />
  );
}
