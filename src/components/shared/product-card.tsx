import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/badge';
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
  return `https://placehold.co/600x450/1E1C1D/D4754B?text=${encodeURIComponent(productName.replace(/\s+/g, '+'))}`;
}

export function ProductCard({
  product,
  requestQuoteLabel,
  className,
}: ProductCardProps) {
  const imageUrl = product.images[0]?.startsWith('http')
    ? product.images[0]
    : getPlaceholderImage(product.name);

  return (
    <GlassCard hover className={cn('h-full flex flex-col', className)}>
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#1E1C1D] mb-4 border border-[rgba(255,255,255,0.06)]">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {product.featured && (
            <Badge className="absolute top-3 left-3">Featured</Badge>
          )}
        </div>
      </Link>
      <div className="flex-1 flex flex-col">
        <Badge variant="secondary" className="w-fit mb-2">
          {product.category}
        </Badge>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-lg text-foreground hover:text-[#D4754B] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
          {product.shortDescription}
        </p>
        <div className="mt-4 flex gap-2">
          <Button asChild variant="secondary" size="sm" className="flex-1">
            <Link href={`/products/${product.slug}`}>Details</Link>
          </Button>
          <Button asChild size="sm" className="flex-1">
            <Link href={`/request-quote?product=${product.slug}`}>
              {requestQuoteLabel}
            </Link>
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
