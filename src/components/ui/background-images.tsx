'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

// Survey equipment images from various sources
const equipmentImages = [
  {
    src: 'https://www.southinstrument.com/uploads/image/2026-01-07/695e22ef33c17.png',
    alt: 'SOUTH H7 GNSS Receiver',
    position: 'top-[10%] left-[5%]',
    size: 'w-48 h-48 md:w-64 md:h-64',
    opacity: 0.08,
  },
  {
    src: 'https://www.southinstrument.com/uploads/image/2025-10-14/68edc6dd21817.png',
    alt: 'Robotic Total Station',
    position: 'top-[40%] right-[3%]',
    size: 'w-40 h-40 md:w-56 md:h-56',
    opacity: 0.06,
  },
  {
    src: 'https://www.southinstrument.com/uploads/image/2025-10-13/68ecbc2b7b7f7.png',
    alt: 'USV AQUA',
    position: 'bottom-[15%] left-[8%]',
    size: 'w-52 h-52 md:w-72 md:h-72',
    opacity: 0.07,
  },
  {
    src: 'https://www.southinstrument.com/uploads/image/2024-09-25/66f3bc65c7805.png',
    alt: 'LiDAR Scanner',
    position: 'bottom-[25%] right-[10%]',
    size: 'w-36 h-36 md:w-48 md:h-48',
    opacity: 0.05,
  },
];

interface BackgroundImagesProps {
  className?: string;
  variant?: 'full' | 'hero' | 'section';
}

export function BackgroundImages({ className, variant = 'full' }: BackgroundImagesProps) {
  // Select images based on variant
  const imagesToShow = variant === 'hero'
    ? equipmentImages.slice(0, 2)
    : variant === 'section'
    ? equipmentImages.slice(1, 3)
    : equipmentImages;

  return (
    <div
      className={cn(
        'absolute inset-0 overflow-hidden pointer-events-none -z-5',
        className
      )}
      aria-hidden="true"
    >
      {imagesToShow.map((image, index) => (
        <div
          key={index}
          className={cn(
            'absolute',
            image.position,
            image.size,
            'blur-2xl'
          )}
          style={{ opacity: image.opacity }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-contain grayscale"
            sizes="(max-width: 768px) 200px, 300px"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

// Simpler version with CSS-based decorative shapes for equipment silhouettes
export function EquipmentBackdrop({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'absolute inset-0 overflow-hidden pointer-events-none -z-5',
        className
      )}
      aria-hidden="true"
    >
      {/* GNSS Receiver silhouette - top left */}
      <div
        className="absolute top-[8%] left-[3%] w-32 h-40 md:w-48 md:h-56 opacity-[0.04] blur-xl"
        style={{
          background: 'radial-gradient(ellipse at center, #D4754B 0%, transparent 70%)',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
        }}
      />

      {/* Total Station silhouette - right side */}
      <div
        className="absolute top-[35%] right-[5%] w-36 h-48 md:w-52 md:h-64 opacity-[0.05] blur-xl"
        style={{
          background: 'radial-gradient(ellipse at center, #DA8F65 0%, transparent 70%)',
          clipPath: 'polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)',
        }}
      />

      {/* Drone silhouette - bottom left */}
      <div
        className="absolute bottom-[12%] left-[10%] w-48 h-24 md:w-72 md:h-36 opacity-[0.04] blur-xl"
        style={{
          background: 'radial-gradient(ellipse at center, #D4754B 0%, transparent 70%)',
        }}
      />

      {/* Survey marker - bottom right */}
      <div
        className="absolute bottom-[20%] right-[15%] w-20 h-32 md:w-28 md:h-44 opacity-[0.03] blur-lg"
        style={{
          background: 'linear-gradient(180deg, #E5484D 0%, transparent 100%)',
          clipPath: 'polygon(50% 0%, 100% 20%, 100% 100%, 50% 85%, 0% 100%, 0% 20%)',
        }}
      />
    </div>
  );
}
