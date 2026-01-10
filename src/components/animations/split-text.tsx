'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  duration?: number;
  delay?: number;
  stagger?: number;
  animationType?: 'fade' | 'slide' | 'scale' | 'rotate';
  trigger?: 'scroll' | 'immediate';
}

export function SplitText({
  children,
  className = '',
  as: Component = 'span',
  duration = 0.8,
  delay = 0,
  stagger = 0.03,
  animationType = 'slide',
  trigger = 'scroll',
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split into characters
    const chars = children.split('').map((char, i) => {
      const span = document.createElement('span');
      span.className = 'inline-block';
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.opacity = '0';

      // Set initial transforms based on animation type
      switch (animationType) {
        case 'slide':
          span.style.transform = 'translateY(100%)';
          break;
        case 'scale':
          span.style.transform = 'scale(0)';
          break;
        case 'rotate':
          span.style.transform = 'rotateX(-90deg)';
          span.style.transformOrigin = 'center bottom';
          break;
        case 'fade':
        default:
          break;
      }

      return span;
    });

    container.innerHTML = '';
    chars.forEach((char) => container.appendChild(char));

    const animate = () => {
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        duration,
        delay,
        stagger,
        ease: 'power3.out',
      });
    };

    if (trigger === 'immediate') {
      animate();
    } else {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: container,
          start: 'top 85%',
          onEnter: animate,
          once: true,
        });
      });

      return () => ctx.revert();
    }
  }, [children, duration, delay, stagger, animationType, trigger]);

  return (
    <Component
      ref={containerRef as React.RefObject<HTMLElement & HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement & HTMLDivElement>}
      className={className}
      style={{ perspective: animationType === 'rotate' ? '1000px' : undefined }}
    >
      {children}
    </Component>
  );
}
