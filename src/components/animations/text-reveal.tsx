'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  duration?: number;
  delay?: number;
  stagger?: number;
  threshold?: number;
  type?: 'chars' | 'words' | 'lines';
}

export function TextReveal({
  children,
  className = '',
  as: Component = 'span',
  duration = 0.6,
  delay = 0,
  stagger = 0.02,
  threshold = 0.2,
  type = 'chars',
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let elements: HTMLSpanElement[] = [];

    if (type === 'chars') {
      container.innerHTML = children
        .split('')
        .map((char) => {
          const space = char === ' ' ? '&nbsp;' : char;
          return `<span class="inline-block overflow-hidden"><span class="inline-block translate-y-full">${space}</span></span>`;
        })
        .join('');
      elements = Array.from(container.querySelectorAll('span > span'));
    } else if (type === 'words') {
      container.innerHTML = children
        .split(' ')
        .map((word) => {
          return `<span class="inline-block overflow-hidden mr-[0.25em]"><span class="inline-block translate-y-full">${word}</span></span>`;
        })
        .join('');
      elements = Array.from(container.querySelectorAll('span > span'));
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: `top ${100 - threshold * 100}%`,
        onEnter: () => {
          gsap.to(elements, {
            y: 0,
            duration,
            delay,
            stagger,
            ease: 'power3.out',
          });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, [children, duration, delay, stagger, threshold, type]);

  return (
    <Component
      ref={containerRef as React.RefObject<HTMLElement & HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement & HTMLDivElement>}
      className={className}
    >
      {children}
    </Component>
  );
}
