'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { MagneticButton } from '@/components/animations';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const t = useTranslations('finalCta');
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const decor = decorRef.current;

    if (!section || !content || !decor) return;

    const ctx = gsap.context(() => {
      // Animate content
      const title = content.querySelector('h2');
      const subtitle = content.querySelector('p');
      const buttons = content.querySelector('.buttons-wrapper');

      gsap.set([title, subtitle, buttons], { opacity: 0, y: 40 });

      ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        onEnter: () => {
          gsap.to(title, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          });
          gsap.to(subtitle, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.1,
            ease: 'power3.out',
          });
          gsap.to(buttons, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.2,
            ease: 'power3.out',
          });
        },
        once: true,
      });

      // Animate decorative elements
      const circles = decor.children;
      gsap.to(circles[0], {
        x: 30,
        y: -20,
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to(circles[1], {
        x: -20,
        y: 30,
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative overflow-hidden">
      {/* Orange gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#d91f20] via-[#c41c1d] to-[#b01919]" />

      {/* Background decoration - responsive sizes */}
      <div ref={decorRef} className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-1/4 -right-1/4 w-[200px] sm:w-[400px] lg:w-[600px] h-[200px] sm:h-[400px] lg:h-[600px] rounded-full bg-white blur-3xl will-change-transform" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[150px] sm:w-[300px] lg:w-[400px] h-[150px] sm:h-[300px] lg:h-[400px] rounded-full bg-white blur-3xl will-change-transform" />
      </div>

      <div className="section-container relative">
        <div ref={contentRef} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-white">
            {t('title')}
          </h2>
          <p className="text-lg lg:text-xl text-white/90 mb-12">
            {t('subtitle')}
          </p>

          <div className="buttons-wrapper flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton strength={0.15}>
              <Button
                asChild
                size="xl"
                className="w-full sm:w-auto bg-background text-foreground hover:bg-background/90 shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
              >
                <Link href="/request-quote">{t('quote')}</Link>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.15}>
              <Button
                asChild
                size="xl"
                variant="outline"
                className="w-full sm:w-auto border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
              >
                <Link href="/book-demo">{t('demo')}</Link>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.15}>
              <Button
                asChild
                size="xl"
                variant="ghost"
                className="w-full sm:w-auto text-white hover:bg-white/10"
              >
                <a href="tel:+381111234567">
                  <Phone className="mr-2 h-5 w-5" />
                  {t('call')}
                </a>
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
