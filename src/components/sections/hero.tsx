'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from '@/components/animations';
import Image from 'next/image';
import {
  Satellite,
  Target,
  Plane,
  ScanLine,
  Activity,
  Anchor,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const trustItems = [
  { key: 'gnss', icon: Satellite },
  { key: 'totalStations', icon: Target },
  { key: 'drones', icon: Plane },
  { key: 'lidar', icon: ScanLine },
  { key: 'monitoring', icon: Activity },
  { key: 'marine', icon: Anchor },
];

// Floating device images for visual storytelling
const floatingDevices = [
  {
    src: 'https://placehold.co/300x400/1E1C1D/D4754B?text=GNSS+G7',
    alt: 'SOUTH Galaxy G7 GNSS Receiver',
    position: 'left-[5%] top-[20%]',
    size: 'w-32 h-40 lg:w-44 lg:h-56',
    delay: 0,
    floatOffset: 15,
  },
  {
    src: 'https://placehold.co/280x350/1E1C1D/D4754B?text=Total+Station',
    alt: 'SOUTH Total Station',
    position: 'right-[8%] top-[15%]',
    size: 'w-28 h-36 lg:w-40 lg:h-52',
    delay: 0.5,
    floatOffset: -12,
  },
  {
    src: 'https://placehold.co/200x250/1E1C1D/D4754B?text=Level',
    alt: 'SOUTH Digital Level',
    position: 'left-[10%] bottom-[25%]',
    size: 'w-20 h-24 lg:w-28 lg:h-36',
    delay: 1,
    floatOffset: 10,
  },
  {
    src: 'https://placehold.co/240x300/1E1C1D/D4754B?text=Drone',
    alt: 'SOUTH Survey Drone',
    position: 'right-[5%] bottom-[20%]',
    size: 'w-24 h-30 lg:w-36 lg:h-44',
    delay: 0.7,
    floatOffset: -8,
  },
];

export function Hero() {
  const t = useTranslations('hero');
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const devicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const buttons = buttonsRef.current;
    const trust = trustRef.current;
    const devices = devicesRef.current;

    if (!section || !title || !subtitle || !buttons || !trust || !devices) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Set initial states
      gsap.set(title, { opacity: 0, y: 60 });
      gsap.set(subtitle, { opacity: 0, y: 40 });
      gsap.set(buttons.children, { opacity: 0, y: 30 });
      gsap.set(trust, { opacity: 0 });
      gsap.set(trust.children, { opacity: 0, y: 20, scale: 0.9 });

      // Device images initial state
      const deviceElements = devices.querySelectorAll('.floating-device');
      gsap.set(deviceElements, { opacity: 0, scale: 0.8, y: 50 });

      // Main content animation
      tl.to(title, { opacity: 1, y: 0, duration: 1, ease: 'power4.out' })
        .to(subtitle, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to(buttons.children, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .to(trust, { opacity: 1, duration: 0.3 }, '-=0.3')
        .to(trust.children, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06 }, '-=0.2');

      // Animate floating devices
      deviceElements.forEach((device, index) => {
        const delay = floatingDevices[index]?.delay || 0;
        const floatOffset = floatingDevices[index]?.floatOffset || 10;

        gsap.to(device, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          delay: 0.5 + delay,
          ease: 'power3.out',
        });

        // Continuous floating animation
        gsap.to(device, {
          y: floatOffset,
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: delay,
        });
      });

      // Subtle parallax on devices (not on text to keep it readable)
      deviceElements.forEach((device, index) => {
        gsap.to(device, {
          y: `+=${50 + index * 20}`,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // Very subtle parallax on title (keep it readable)
      gsap.to(title, {
        yPercent: 15,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden min-h-screen flex items-center py-20 lg:py-32"
    >
      {/* Floating Device Images */}
      <div ref={devicesRef} className="absolute inset-0 pointer-events-none hidden md:block">
        {floatingDevices.map((device, index) => (
          <div
            key={index}
            className={`floating-device absolute ${device.position} ${device.size} rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border border-[rgba(255,255,255,0.1)] backdrop-blur-sm`}
          >
            <Image
              src={device.src}
              alt={device.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100px, 200px"
            />
            {/* Glass overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,15,18,0.6)] to-transparent" />
          </div>
        ))}
      </div>

      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-[#D4754B]/40 animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-[#DA8F65]/50 animate-pulse" style={{ animationDelay: '0.3s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-[#D4754B]/30 animate-pulse" style={{ animationDelay: '0.7s' }} />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 rounded-full bg-[#DA8F65]/40 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading */}
          <h1
            ref={titleRef}
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="block bg-gradient-to-r from-[#D4754B] via-[#DA8F65] to-[#D4754B] bg-clip-text text-transparent">
              {t('title')}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="mt-6 text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            {t('subtitle')}
          </p>

          {/* CTA Buttons */}
          <div ref={buttonsRef} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton strength={0.2}>
              <Button asChild size="xl" className="w-full sm:w-auto text-base">
                <Link href="/request-quote">{t('cta.quote')}</Link>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button asChild variant="secondary" size="xl" className="w-full sm:w-auto text-base">
                <Link href="/book-demo">{t('cta.demo')}</Link>
              </Button>
            </MagneticButton>
          </div>

          {/* Trust Row - Categories */}
          <div ref={trustRef} className="mt-16 pt-8 border-t border-[rgba(255,255,255,0.08)]">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-8">
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className="flex flex-col items-center gap-2 text-muted-foreground hover:text-[#D4754B] transition-all duration-300 group cursor-pointer"
                  >
                    <div className="p-3 sm:p-4 rounded-full bg-[rgba(255,255,255,0.06)] backdrop-blur-sm border border-[rgba(255,255,255,0.1)] group-hover:bg-[rgba(212,117,75,0.15)] group-hover:border-[rgba(212,117,75,0.3)] group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </div>
                    <span className="text-[10px] sm:text-xs font-medium tracking-wide uppercase">
                      {t(`trust.${item.key}`)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0F0F12] via-[rgba(15,15,18,0.8)] to-transparent pointer-events-none" />
    </section>
  );
}
