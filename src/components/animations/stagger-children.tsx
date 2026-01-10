'use client';

import { useEffect, useRef, Children, cloneElement, isValidElement } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  ease?: string;
  threshold?: number;
}

export function StaggerChildren({
  children,
  className = '',
  stagger = 0.1,
  duration = 0.6,
  delay = 0,
  direction = 'up',
  distance = 40,
  ease = 'power3.out',
  threshold = 0.2,
}: StaggerChildrenProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.children;
    if (items.length === 0) return;

    const getInitialTransform = () => {
      switch (direction) {
        case 'up':
          return { y: distance, x: 0 };
        case 'down':
          return { y: -distance, x: 0 };
        case 'left':
          return { x: distance, y: 0 };
        case 'right':
          return { x: -distance, y: 0 };
        case 'none':
        default:
          return { x: 0, y: 0 };
      }
    };

    const initialTransform = getInitialTransform();

    // Set initial state
    gsap.set(items, {
      opacity: 0,
      ...initialTransform,
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: `top ${100 - threshold * 100}%`,
        onEnter: () => {
          gsap.to(items, {
            opacity: 1,
            x: 0,
            y: 0,
            duration,
            delay,
            stagger,
            ease,
          });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, [direction, distance, duration, delay, stagger, ease, threshold]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
