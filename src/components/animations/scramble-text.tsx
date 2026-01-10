'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  speed?: number;
  delay?: number;
  trigger?: 'scroll' | 'immediate' | 'hover';
  chars?: string;
  once?: boolean;
}

export function ScrambleText({
  text,
  className = '',
  as: Component = 'span',
  speed = 0.03,
  delay = 0,
  trigger = 'scroll',
  chars = '!<>-_\\/[]{}—=+*^?#________',
  once = true,
}: ScrambleTextProps) {
  const elementRef = useRef<HTMLElement>(null);
  const [displayText, setDisplayText] = useState(text);
  const [hasAnimated, setHasAnimated] = useState(false);
  const frameRef = useRef(0);

  const scramble = (finalText: string) => {
    if (hasAnimated && once) return;

    let iteration = 0;
    const letters = finalText.split('');

    const animate = () => {
      setDisplayText(
        letters
          .map((letter, index) => {
            if (letter === ' ') return ' ';
            if (index < iteration) return finalText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration < letters.length) {
        iteration += 1 / 3;
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(finalText);
        setHasAnimated(true);
      }
    };

    setTimeout(() => {
      frameRef.current = requestAnimationFrame(animate);
    }, delay * 1000);
  };

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (trigger === 'immediate') {
      scramble(text);
    } else if (trigger === 'scroll') {
      const scrollTrigger = ScrollTrigger.create({
        trigger: element,
        start: 'top 85%',
        onEnter: () => scramble(text),
        once: true,
      });

      return () => {
        scrollTrigger.kill();
        cancelAnimationFrame(frameRef.current);
      };
    }

    return () => cancelAnimationFrame(frameRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, trigger, delay, once]);

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      scramble(text);
    }
  };

  return (
    <Component
      ref={elementRef as React.RefObject<HTMLElement & HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement & HTMLDivElement>}
      className={className}
      onMouseEnter={handleMouseEnter}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      {displayText}
    </Component>
  );
}
