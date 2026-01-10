'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { GlassCard } from '@/components/shared/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { FileDown, Book } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function DownloadCTA() {
  const t = useTranslations('downloadCta');
  const [email, setEmail] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const leftDeviceRef = useRef<HTMLDivElement>(null);
  const rightDeviceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const leftDevice = leftDeviceRef.current;
    const rightDevice = rightDeviceRef.current;

    if (!section || !card || !leftDevice || !rightDevice) return;

    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(card, { opacity: 0, y: 60, scale: 0.95 });
      gsap.set(leftDevice, { opacity: 0, x: -80, rotate: -15 });
      gsap.set(rightDevice, { opacity: 0, x: 80, rotate: 15 });

      ScrollTrigger.create({
        trigger: card,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
          });
          gsap.to(leftDevice, {
            opacity: 1,
            x: 0,
            rotate: -8,
            duration: 1.2,
            delay: 0.3,
            ease: 'power3.out',
          });
          gsap.to(rightDevice, {
            opacity: 1,
            x: 0,
            rotate: 8,
            duration: 1.2,
            delay: 0.4,
            ease: 'power3.out',
          });
        },
        once: true,
      });

      // Add floating animation to the icon
      const icon = card.querySelector('.floating-icon');
      if (icon) {
        gsap.to(icon, {
          y: -8,
          duration: 2,
          ease: 'power1.inOut',
          repeat: -1,
          yoyo: true,
        });
      }

      // Continuous floating for devices
      gsap.to(leftDevice, {
        y: 15,
        rotate: -12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(rightDevice, {
        y: -15,
        rotate: 12,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    window.open('/downloads/south-catalogue-2026.pdf', '_blank');
    setEmail('');
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative overflow-hidden">
      {/* Left floating device */}
      <div
        ref={leftDeviceRef}
        className="absolute left-[5%] top-1/2 -translate-y-1/2 w-28 h-36 lg:w-36 lg:h-48 hidden lg:block pointer-events-none"
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)] shadow-xl shadow-black/30 transform-gpu">
          <Image
            src="https://placehold.co/200x280/1E1C1D/D4754B?text=Level"
            alt="SOUTH Digital Level"
            fill
            className="object-cover"
            sizes="150px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,15,18,0.7)] to-transparent" />
        </div>
        <div className="absolute -inset-4 bg-[#D4754B]/10 rounded-full blur-2xl -z-10" />
      </div>

      {/* Right floating device */}
      <div
        ref={rightDeviceRef}
        className="absolute right-[5%] top-1/2 -translate-y-1/2 w-28 h-36 lg:w-36 lg:h-48 hidden lg:block pointer-events-none"
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)] shadow-xl shadow-black/30 transform-gpu">
          <Image
            src="https://placehold.co/200x280/1E1C1D/D4754B?text=Station"
            alt="SOUTH Total Station"
            fill
            className="object-cover"
            sizes="150px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,15,18,0.7)] to-transparent" />
        </div>
        <div className="absolute -inset-4 bg-[#D4754B]/10 rounded-full blur-2xl -z-10" />
      </div>

      <div className="section-container relative z-10">
        <div ref={cardRef}>
          <GlassCard className="max-w-4xl mx-auto text-center" padding="lg" hover>
            <div className="floating-icon inline-flex p-5 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] text-[#D4754B] mb-6">
              <Book className="h-12 w-12" />
            </div>

            <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              {t('title')}
            </h2>

            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              {t('subtitle')}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
              <Input
                type="email"
                placeholder={t('emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" className="group">
                <FileDown className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                {t('cta')}
              </Button>
            </form>

            <p className="text-sm text-muted-foreground">
              <a
                href="/downloads/south-catalogue-2026.pdf"
                download
                className="underline hover:text-[#D4754B] transition-colors"
              >
                {t('orDownload')}
              </a>
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
