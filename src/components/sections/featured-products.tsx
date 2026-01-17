'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { SectionHeader } from '@/components/shared/section-header';
import { ProductCard } from '@/components/shared/product-card';
import { Button } from '@/components/ui/button';
import { MagneticButton } from '@/components/animations';
import { getFeaturedProducts } from '@/data/products';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProducts() {
  const t = useTranslations('featuredProducts');
  const featuredProducts = getFeaturedProducts();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;
    const cta = ctaRef.current;

    if (!section || !header || !grid || !cta) return;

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

      // Animate product cards with scale and opacity
      const cards = grid.children;
      gsap.set(cards, { opacity: 0, y: 60, scale: 0.95 });

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
          });
        },
        once: true,
      });

      // Animate CTA button
      gsap.set(cta, { opacity: 0, y: 20 });

      ScrollTrigger.create({
        trigger: cta,
        start: 'top 90%',
        onEnter: () => {
          gsap.to(cta, {
            opacity: 1,
            y: 0,
            duration: 0.6,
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
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              requestQuoteLabel={t('requestQuote')}
            />
          ))}
        </div>

        <div ref={ctaRef} className="mt-12 text-center">
          <MagneticButton strength={0.2}>
            <Button asChild variant="outline" size="lg">
              <Link href="/products">
                {t('viewAll')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
