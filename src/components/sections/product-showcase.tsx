'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseProduct {
  name: string;
  tagline: string;
  image: string;
  features: string[];
}

const showcaseProducts: ShowcaseProduct[] = [
  {
    name: 'ALPS1 GNSS',
    tagline: 'Survey Made Simple',
    image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south-alps1-gnss-prijemnik-prednji-pogled.webp?v=1768649894',
    features: ['800 Channels', 'Multi-Constellation Support', 'RTK 10mm + 1ppm Accuracy'],
  },
  {
    name: 'DL Series Nivelir',
    tagline: 'Precision Leveling',
    image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south_dl_serija_digitalni_nivelir.webp?v=1768649895',
    features: ['0.3mm per km Accuracy', 'Electronic Bar-Code Reading', '10,000 Points Storage'],
  },
  {
    name: 'SLAM RTK ME',
    tagline: 'Indoor-Outdoor Scanning',
    image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/south-slam-rtk-me-gnss-slam-rucni-skener-bocni-pogled.webp?v=1768649894',
    features: ['3cm SLAM Accuracy', 'Visual SLAM Technology', 'Seamless Environment Transition'],
  },
];

export function ProductShowcase() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,28,29,0.6)] to-transparent pointer-events-none" />

      <div className="section-container relative">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-20">
          <p className="text-sm uppercase tracking-widest text-[#d91f20] mb-3 sm:mb-4">Featured Equipment</p>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground">
            Professional-Grade Surveying
          </h2>
        </div>

        {/* Products */}
        <div ref={productsRef} className="space-y-16 sm:space-y-24 lg:space-y-48">
          {showcaseProducts.map((product, index) => (
            <div
              key={product.name}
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
                  {product.tagline}
                </h3>
                <div className="space-y-2 sm:space-y-3 mt-4 sm:mt-8">
                  {product.features.map((feature, i) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
