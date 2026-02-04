'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from '@/components/animations';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const categoryItems = [
  { key: 'gnss', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/gnss-rtk-prijemnici-ikonica.webp?v=1770025021', href: '/products?category=gnss-rtk' },
  { key: 'totalStations', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/totalne-stanice-ikonica.webp?v=1770025021', href: '/products?category=total-stations' },
  { key: 'levels', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/geodetski-niveliri-ikonica.webp?v=1770025021', href: '/products?category=levels' },
  { key: 'drones', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/dronovi-ikonica.webp?v=1770025021', href: '/products?category=drones' },
  { key: 'marine', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/usv_brodovi-ikonica.webp?v=1770025021', href: '/products?category=marine' },
  { key: 'lidar', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/rucni-3d-skeneri-ikonica.webp?v=1770025022', href: '/products?category=lidar' },
];

export function Hero() {
  const t = useTranslations('hero');
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const buttons = buttonsRef.current;
    const categories = categoriesRef.current;

    if (!section || !title || !subtitle || !buttons || !categories) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Set initial states
      gsap.set(title, { opacity: 0, y: 60 });
      gsap.set(subtitle, { opacity: 0, y: 40 });
      gsap.set(buttons.children, { opacity: 0, y: 30 });
      gsap.set(categories, { opacity: 0 });
      gsap.set(categories.children, { opacity: 0, y: 20, scale: 0.9 });

      // Main content animation
      tl.to(title, { opacity: 1, y: 0, duration: 1, ease: 'power4.out' })
        .to(subtitle, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to(buttons.children, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .to(categories, { opacity: 1, duration: 0.3 }, '-=0.3')
        .to(categories.children, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08 }, '-=0.2');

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
      className="relative overflow-hidden"
    >
      {/* Background Video - ONLY this layer is absolute */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://cdn.shopify.com/videos/c/o/v/efb80be762b84d4d878d39d076a589dc.mp4"
            type="video/mp4"
          />
        </video>
        {/* Overlay - dark in both modes for video contrast */}
        <div className="absolute inset-0 bg-[#0F0F12]/70 dark:bg-[#0F0F12]/75" />
      </div>

      {/* Content layer - ALL IN NORMAL DOCUMENT FLOW */}
      <div className="relative z-10 min-h-[85svh] flex flex-col items-center justify-center py-20 sm:py-24 lg:py-28">
        <div className="section-container flex flex-col items-center text-center gap-6 sm:gap-8">
          {/* Main heading */}
          <h1
            ref={titleRef}
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span className="block bg-gradient-to-r from-[#d91f20] via-[#e54647] to-[#d91f20] bg-clip-text text-transparent leading-tight">
              {t('title')}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-base sm:text-lg lg:text-xl xl:text-2xl text-white/80 max-w-2xl leading-relaxed px-4 sm:px-0"
          >
            {t('subtitle')}
          </p>

          {/* CTA Buttons - IN FLOW with flex, not absolute */}
          <div
            ref={buttonsRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0 mt-2 sm:mt-4"
          >
            <MagneticButton strength={0.2}>
              <Button asChild size="2xl" className="w-full sm:w-auto min-w-[200px]">
                <Link href="/request-quote">{t('cta.quote')}</Link>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button asChild variant="secondary" size="2xl" className="w-full sm:w-auto min-w-[200px] !bg-white/10 !border-white/20 !text-white hover:!bg-white/20">
                <Link href="/book-demo">{t('cta.demo')}</Link>
              </Button>
            </MagneticButton>
          </div>

          {/* Category Circles - IN FLOW, hidden on mobile, shown on md+ */}
          <div
            ref={categoriesRef}
            className="hidden md:block w-full max-w-5xl mt-8 lg:mt-12"
          >
            <div className="grid grid-cols-6 gap-3 lg:gap-6">
              {categoryItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="flex flex-col items-center gap-2 lg:gap-3 text-white/70 hover:text-[#EF4444] transition-all duration-300 group cursor-pointer"
                >
                  <div className="p-2 lg:p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 group-hover:bg-[rgba(217,31,32,0.15)] group-hover:border-[rgba(217,31,32,0.3)] group-hover:scale-110 transition-all duration-300 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={t(`categories.${item.key}`)}
                      width={80}
                      height={80}
                      className="h-10 w-10 lg:h-16 lg:w-16 xl:h-20 xl:w-20 object-contain"
                    />
                  </div>
                  <span className="text-[10px] lg:text-xs font-medium tracking-wide text-center leading-tight">
                    {t(`categories.${item.key}`)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent pointer-events-none z-0" />
    </section>
  );
}
