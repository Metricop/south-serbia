'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  threshold?: number;
  once?: boolean;
  ease?: string;
}

export function FadeIn({
  children,
  className = '',
  direction = 'up',
  distance = 60,
  duration = 0.8,
  delay = 0,
  stagger = 0,
  threshold = 0.2,
  once = true,
  ease = 'power3.out',
}: FadeInProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const getTransform = () => {
      switch (direction) {
        case 'up':
          return { y: distance };
        case 'down':
          return { y: -distance };
        case 'left':
          return { x: distance };
        case 'right':
          return { x: -distance };
        case 'none':
        default:
          return {};
      }
    };

    // Set initial state
    gsap.set(element, {
      opacity: 0,
      ...getTransform(),
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: `top ${100 - threshold * 100}%`,
        onEnter: () => {
          gsap.to(element, {
            opacity: 1,
            x: 0,
            y: 0,
            duration,
            delay,
            ease,
            stagger,
          });
        },
        once,
      });
    });

    return () => ctx.revert();
  }, [direction, distance, duration, delay, stagger, threshold, once, ease]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
