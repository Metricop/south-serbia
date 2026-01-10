'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { SectionHeader } from '@/components/shared/section-header';
import { ProductCard } from '@/components/shared/product-card';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export function FeaturedProducts() {
  const t = useTranslations('featuredProducts');
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              requestQuoteLabel={t('requestQuote')}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/products">
              {t('viewAll')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
