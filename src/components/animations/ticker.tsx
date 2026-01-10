'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface TickerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  gap?: number;
}

export function Ticker({
  children,
  className = '',
  speed = 30,
  direction = 'left',
  pauseOnHover = true,
  gap = 48,
}: TickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    // Clone the content for seamless loop
    const items = track.children[0] as HTMLElement;
    if (!items) return;

    const clone = items.cloneNode(true) as HTMLElement;
    track.appendChild(clone);

    const itemWidth = items.offsetWidth + gap;
    const totalDuration = itemWidth / speed;

    const xStart = direction === 'left' ? 0 : -itemWidth;
    const xEnd = direction === 'left' ? -itemWidth : 0;

    gsap.set(track, { x: xStart });

    animationRef.current = gsap.to(track, {
      x: xEnd,
      duration: totalDuration,
      ease: 'none',
      repeat: -1,
    });

    return () => {
      animationRef.current?.kill();
    };
  }, [speed, direction, gap]);

  const handleMouseEnter = () => {
    if (pauseOnHover && animationRef.current) {
      gsap.to(animationRef.current, { timeScale: 0, duration: 0.3 });
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover && animationRef.current) {
      gsap.to(animationRef.current, { timeScale: 1, duration: 0.3 });
    }
  };

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="flex will-change-transform" style={{ gap }}>
        <div className="flex shrink-0" style={{ gap }}>
          {children}
        </div>
      </div>
    </div>
  );
}
