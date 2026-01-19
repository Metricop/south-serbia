'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface GlowBackdropProps {
  className?: string;
  variant?: 'default' | 'subtle' | 'intense';
  showBackground?: boolean;
}

export function GlowBackdrop({
  className,
  variant = 'default',
  showBackground = true
}: GlowBackdropProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 pointer-events-none -z-10 overflow-hidden',
        className
      )}
      aria-hidden="true"
    >
      {/* Light mode: Clean solid background */}
      <div className="absolute inset-0 bg-[#FAFAFA] dark:bg-transparent" />

      {/* Dark mode only: Background image with overlay */}
      {showBackground && (
        <div className="absolute inset-0 hidden dark:block">
          <Image
            src="/images/southserbia.webp"
            alt=""
            fill
            className="object-cover opacity-25"
            sizes="100vw"
            priority
          />
          {/* Dark overlay for better text contrast */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(15, 15, 18, 0.7) 0%, rgba(15, 15, 18, 0.85) 50%, rgba(15, 15, 18, 0.95) 100%)',
            }}
          />
        </div>
      )}

      {/* Light mode: Subtle gradient at bottom */}
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 h-[40%]',
          'dark:hidden'
        )}
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(196, 28, 29, 0.03) 100%)',
        }}
      />

      {/* Dark mode: Primary orange glow at bottom */}
      <div
        className={cn(
          'absolute bottom-[-30%] left-1/2 -translate-x-1/2',
          'w-[140%] h-[80%]',
          'rounded-full blur-[80px]',
          'hidden dark:block',
          variant === 'subtle' && 'dark:opacity-50',
          variant === 'intense' && 'dark:opacity-100'
        )}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212, 117, 75, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* Dark mode: Secondary red fringe */}
      <div
        className={cn(
          'absolute bottom-[-20%] left-1/2 -translate-x-1/2',
          'w-[80%] h-[50%]',
          'rounded-full blur-[60px]',
          'hidden dark:block',
          variant === 'subtle' && 'dark:opacity-30',
          variant === 'intense' && 'dark:opacity-80'
        )}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(229, 72, 77, 0.12) 0%, transparent 60%)',
        }}
      />

      {/* Dark mode: Top ambient glow */}
      <div
        className={cn(
          'absolute top-[-20%] right-[-10%]',
          'w-[60%] h-[50%]',
          'rounded-full blur-[100px] opacity-30',
          'hidden dark:block'
        )}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(218, 143, 101, 0.15) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
