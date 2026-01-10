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
    name: 'Galaxy G7',
    tagline: 'Precision Redefined',
    image: 'https://placehold.co/500x600/1E1C1D/D4754B?text=Galaxy+G7',
    features: ['IMU Tilt Compensation', '1408 Channels', 'RTK 8mm Accuracy'],
  },
  {
    name: 'N3 Total Station',
    tagline: 'Survey Excellence',
    image: 'https://placehold.co/500x600/1E1C1D/D4754B?text=N3+Station',
    features: ['1" Angular Accuracy', '800m Reflectorless', 'Color Touchscreen'],
  },
  {
    name: 'DL7 Digital Level',
    tagline: 'Leveling Perfected',
    image: 'https://placehold.co/500x600/1E1C1D/D4754B?text=DL7+Level',
    features: ['0.3mm Accuracy', 'IP67 Rated', 'USB Data Transfer'],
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
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-widest text-[#D4754B] mb-4">Featured Equipment</p>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
            Professional-Grade Surveying
          </h2>
        </div>

        {/* Products */}
        <div ref={productsRef} className="space-y-32 lg:space-y-48">
          {showcaseProducts.map((product, index) => (
            <div
              key={product.name}
              className={`showcase-card flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-12 lg:gap-20`}
            >
              {/* Product Image */}
              <div className="showcase-image relative w-full lg:w-1/2 aspect-[4/5] max-w-md">
                <div className="absolute inset-0 rounded-3xl overflow-hidden border border-[rgba(255,255,255,0.1)] shadow-2xl shadow-black/40">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
                </div>
                {/* Floating glow */}
                <div className="absolute -inset-4 bg-[#D4754B]/10 rounded-3xl blur-2xl -z-10" />
              </div>

              {/* Product Content */}
              <div className="showcase-content w-full lg:w-1/2 text-center lg:text-left">
                <p className="text-sm uppercase tracking-widest text-[#D4754B] mb-2">
                  SOUTH {product.name}
                </p>
                <h3 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  {product.tagline}
                </h3>
                <div className="space-y-3 mt-8">
                  {product.features.map((feature, i) => (
                    <div
                      key={i}
                      className="showcase-feature flex items-center gap-3 text-muted-foreground"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#D4754B]" />
                      <span className="text-lg">{feature}</span>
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
