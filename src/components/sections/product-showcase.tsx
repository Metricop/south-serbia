'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseProduct {
  key: string;
  name: string;
  image: string;
}

const showcaseProducts: ShowcaseProduct[] = [
  {
    key: 'alps1',
    name: 'ALPS1 GNSS',
    image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south-alps1-gnss-prijemnik-prednji-pogled.webp?v=1768649894',
  },
  {
    key: 'dlSeries',
    name: 'DL Series Nivelir',
    image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south_dl_serija_digitalni_nivelir.webp?v=1768649895',
  },
  {
    key: 'slamRtkMe',
    name: 'SLAM RTK ME',
    image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south-slam-rtk-me-gnss-slam-rucni-skener-bocni-pogled.webp?v=1768649894',
  },
];

export function ProductShowcase() {
  const t = useTranslations('productShowcase');
  const containerRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const products = productsRef.current;

    if (!container || !products) return;

    const ctx = gsap.context(() => {
      const productCards = products.querySelectorAll('.showcase-card');

      productCards.forEach((card, index) => {
        const image = card.querySelector('.showcase-image');
        const content = card.querySelector('.showcase-content');
        const features = card.querySelectorAll('.showcase-feature');

        // Set initial states
        gsap.set(image, { opacity: 0, scale: 0.8, x: index % 2 === 0 ? -100 : 100 });
        gsap.set(content, { opacity: 0, y: 50 });
        gsap.set(features, { opacity: 0, x: -20 });

        // Create scroll-triggered animation
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse',
          },
        });

        tl.to(image, { opacity: 1, scale: 1, x: 0, duration: 1, ease: 'power3.out' })
          .to(content, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
          .to(features, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, '-=0.4');

        // Parallax effect on the image
        gsap.to(image, {
          yPercent: -15,
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F8F9FA] to-transparent dark:via-[rgba(30,28,29,0.6)] pointer-events-none" />

      <div className="section-container relative">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-20">
          <p className="text-sm uppercase tracking-widest text-[#d91f20] mb-3 sm:mb-4">{t('label')}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground">
            {t('title')}
          </h2>
        </div>

        {/* Products */}
        <div ref={productsRef} className="space-y-16 sm:space-y-24 lg:space-y-48">
          {showcaseProducts.map((product, index) => {
            const features = t.raw(`products.${product.key}.features`) as string[];
            return (
              <div
                key={product.key}
                className={`showcase-card flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-8 sm:gap-12 lg:gap-20`}
              >
                {/* Product Image */}
                <div className="showcase-image relative w-full lg:w-1/2 aspect-[4/5] max-w-xs sm:max-w-md">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain drop-shadow-2xl"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, 50vw"
                  />
                  {/* Subtle ambient glow */}
                  <div className="absolute -inset-4 bg-[#d91f20]/10 rounded-full blur-3xl -z-10" />
                </div>

                {/* Product Content */}
                <div className="showcase-content w-full lg:w-1/2 text-center lg:text-left">
                  <p className="text-xs sm:text-sm uppercase tracking-widest text-[#d91f20] mb-2">
                    SOUTH {product.name}
                  </p>
                  <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
                    {t(`products.${product.key}.tagline`)}
                  </h3>
                  <div className="space-y-2 sm:space-y-3 mt-4 sm:mt-8">
                    {features.map((feature, i) => (
                      <div
                        key={i}
                        className="showcase-feature flex items-center justify-center lg:justify-start gap-2 sm:gap-3 text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#d91f20] shrink-0" />
                        <span className="text-sm sm:text-base lg:text-lg">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
