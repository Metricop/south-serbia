'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqItems } from '@/data/faq';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FAQ() {
  const t = useTranslations();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const accordion = accordionRef.current;

    if (!section || !header || !accordion) return;

    const ctx = gsap.context(() => {
      // Animate header
      gsap.set(header, { opacity: 0, y: 30 });

      ScrollTrigger.create({
        trigger: header,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(header, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          });
        },
        once: true,
      });

      // Animate accordion items
      const items = accordion.querySelectorAll('[data-accordion-item]');
      gsap.set(items, { opacity: 0, x: -30 });

      ScrollTrigger.create({
        trigger: accordion,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(items, {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
          });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28">
      <div className="section-container">
        <div ref={headerRef}>
          <SectionHeader
            title={t('faq.title')}
            subtitle={t('faq.subtitle')}
          />
        </div>

        <div ref={accordionRef} className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                data-accordion-item
                className="rounded-xl sm:rounded-2xl px-4 sm:px-6 border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] backdrop-blur-sm data-[state=open]:border-[rgba(217,31,32,0.2)] data-[state=open]:bg-[rgba(255,255,255,0.06)] transition-all duration-300"
              >
                <AccordionTrigger className="hover:no-underline text-left py-4 sm:py-6 text-sm sm:text-base text-foreground hover:text-[#d91f20] [&[data-state=open]]:text-[#d91f20] transition-colors duration-200 min-h-[48px]">
                  {t(item.questionKey)}
                </AccordionTrigger>
                <AccordionContent className="pb-4 sm:pb-6 text-sm sm:text-base text-muted-foreground">
                  {t(item.answerKey)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
