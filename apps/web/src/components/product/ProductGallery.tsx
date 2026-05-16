'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ZoomIn, Play } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  hasVideo?: boolean;
}

export function ProductGallery({ images, hasVideo = false }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  const thumbnails = [...images];
  if (hasVideo) {
    thumbnails.push('video');
  }

  return (
    <div className="w-full">
      {/* Main Image */}
      <div className="relative aspect-square md:aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden mb-4 group">
        <Image
          src={images[activeImage]}
          alt="Продукт"
          className="w-full h-full object-contain"
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
        />

        {/* Zoom Hint */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/60 text-white px-3 py-2 rounded-lg text-[12px] opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-4 h-4" />
          Нажмите для увеличения
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto">
        {thumbnails.map((thumb, index) => {
          const isVideo = thumb === 'video';
          const isActive = isVideo ? false : activeImage === index;

          return (
            <button
              key={index}
              onClick={() => !isVideo && setActiveImage(index)}
              className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                isActive
                  ? 'border-[var(--primary-brand)]'
                  : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
              }`}
            >
              {isVideo ? (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center relative">
                  <Play className="w-6 h-6 text-[var(--text-muted)]" />
                  <span className="absolute bottom-1 left-0 right-0 text-[10px] text-center text-[var(--text-muted)]">
                    Видео
                  </span>
                </div>
              ) : (
                <Image
                  src={images[index]}
                  alt={`Фото товара ${index + 1}`}
                  className="w-full h-full object-cover"
                  width={80}
                  height={80}
                  sizes="80px"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
