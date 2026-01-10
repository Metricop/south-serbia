'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface GlowBackdropProps {
  className?: string;
  variant?: 'default' | 'subtle' | 'intense';
  showEquipment?: boolean;
}

// Using Unsplash images for survey/construction equipment - reliable CDN
const equipmentImages = [
  {
    // Drone/UAV image
    src: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&q=80',
    alt: 'Survey Drone',
    className: 'top-[5%] left-[2%] w-64 h-44 md:w-96 md:h-64',
    blur: 'blur-md',
    opacity: 0.15,
  },
  {
    // Construction/Survey scene
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    alt: 'Construction Survey',
    className: 'top-[35%] right-[0%] w-56 h-72 md:w-80 md:h-96',
    blur: 'blur-lg',
    opacity: 0.1,
  },
  {
    // Technology/Equipment
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
    alt: 'Survey Technology',
    className: 'bottom-[5%] left-[5%] w-72 h-48 md:w-[28rem] md:h-72',
    blur: 'blur-md',
    opacity: 0.12,
  },
  {
    // Aerial/Mapping view
    src: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80',
    alt: 'Aerial Mapping',
    className: 'bottom-[15%] right-[5%] w-48 h-48 md:w-72 md:h-72',
    blur: 'blur-lg',
    opacity: 0.08,
  },
];

export function GlowBackdrop({
  className,
  variant = 'default',
  showEquipment = true
}: GlowBackdropProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 pointer-events-none -z-10 overflow-hidden',
        className
      )}
      aria-hidden="true"
    >
      {/* Equipment imagery - real photos with blur */}
      {showEquipment && (
        <>
          {equipmentImages.map((img, index) => (
            <div
              key={index}
              className={cn('absolute', img.className, img.blur)}
              style={{ opacity: img.opacity }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover grayscale"
                sizes="(max-width: 768px) 300px, 500px"
                unoptimized
              />
              {/* Orange tint overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(212, 117, 75, 0.3) 0%, rgba(30, 28, 29, 0.5) 100%)',
                  mixBlendMode: 'overlay'
                }}
              />
            </div>
          ))}
        </>
      )}

      {/* Primary orange glow at bottom */}
      <div
        className={cn(
          'absolute bottom-[-30%] left-1/2 -translate-x-1/2',
          'w-[140%] h-[80%]',
          'rounded-full blur-[80px]',
          variant === 'subtle' && 'opacity-50',
          variant === 'intense' && 'opacity-100'
        )}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212, 117, 75, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* Secondary red fringe */}
      <div
        className={cn(
          'absolute bottom-[-20%] left-1/2 -translate-x-1/2',
          'w-[80%] h-[50%]',
          'rounded-full blur-[60px]',
          variant === 'subtle' && 'opacity-30',
          variant === 'intense' && 'opacity-80'
        )}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(229, 72, 77, 0.12) 0%, transparent 60%)',
        }}
      />

      {/* Top ambient glow */}
      <div
        className={cn(
          'absolute top-[-20%] right-[-10%]',
          'w-[60%] h-[50%]',
          'rounded-full blur-[100px] opacity-30'
        )}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(218, 143, 101, 0.15) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
