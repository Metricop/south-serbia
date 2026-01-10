'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SlideInProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'left' | 'right';
  distance?: string;
  duration?: number;
  delay?: number;
  ease?: string;
  threshold?: number;
}

export function SlideIn({
  children,
  className = '',
  direction = 'left',
  distance = '100%',
  duration = 1,
  delay = 0,
  ease = 'power3.out',
  threshold = 0.2,
}: SlideInProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const xValue = direction === 'left' ? `-${distance}` : distance;

    gsap.set(element, {
      x: xValue,
      opacity: 0,
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: `top ${100 - threshold * 100}%`,
        onEnter: () => {
          gsap.to(element, {
            x: 0,
            opacity: 1,
            duration,
            delay,
            ease,
          });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, [direction, distance, duration, delay, ease, threshold]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
