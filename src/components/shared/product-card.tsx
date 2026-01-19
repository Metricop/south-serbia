'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { GlassCard } from './glass-card';
import type { Product } from '@/types/product';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  requestQuoteLabel: string;
  className?: string;
}

// Helper to get placeholder image URL
function getPlaceholderImage(productName: string): string {
  // Use placehold.co with survey equipment themed colors
  return `https://placehold.co/600x450/1E1C1D/d91f20?text=${encodeURIComponent(productName.replace(/\s+/g, '+'))}`;
}

export function ProductCard({
  product,
  requestQuoteLabel,
  className,
}: ProductCardProps) {
  const t = useTranslations('common');
  const tProduct = useTranslations('productData');

  const imageUrl = product.images[0]?.startsWith('http')
    ? product.images[0]
    : getPlaceholderImage(product.name);

  // Get translated product content - always use translation if key exists
  let shortDescription = product.shortDescription;
  try {
    const translated = tProduct(`${product.slug}.shortDescription`);
    if (translated && !translated.includes(product.slug)) {
      shortDescription = translated;
    }
  } catch {
    // Keep default if translation doesn't exist
  }

  return (
    <GlassCard hover className={cn('h-full flex flex-col', className)}>
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-transparent mb-4">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-contain transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className="flex-1 flex flex-col">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg text-foreground hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
          {shortDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild variant="secondary" size="sm" className="flex-1 min-w-[90px] whitespace-nowrap">
            <Link href={`/products/${product.slug}`}>{t('viewDetails')}</Link>
          </Button>
          <Button asChild size="sm" className="flex-1 min-w-[90px] whitespace-nowrap">
            <Link href={`/request-quote?product=${product.slug}`}>
              {requestQuoteLabel}
            </Link>
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
