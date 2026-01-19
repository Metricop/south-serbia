'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GlassCard } from '@/components/shared/glass-card';
import { ProductCard } from '@/components/shared/product-card';
import { getRelatedProducts } from '@/data/products';
import type { Product } from '@/types/product';
import {
  Check,
  Download,
  FileText,
  ArrowLeft,
} from 'lucide-react';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const t = useTranslations('products');
  const tDetail = useTranslations('productDetail');
  const tProduct = useTranslations('productData');
  const relatedProducts = getRelatedProducts(product.relatedProducts);

  // Get translated product content
  let shortDescription = product.shortDescription;
  let highlights = product.highlights;

  try {
    const translatedDesc = tProduct(`${product.slug}.shortDescription`);
    if (translatedDesc && !translatedDesc.includes(product.slug)) {
      shortDescription = translatedDesc;
    }
    const translatedHighlights = tProduct.raw(`${product.slug}.highlights`) as string[];
    if (translatedHighlights && Array.isArray(translatedHighlights)) {
      highlights = translatedHighlights;
    }
  } catch {
    // Keep defaults if translation doesn't exist
  }

  return (
    <div className="section-container py-8 lg:py-16">
      {/* Back Link */}
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t('title')}
      </Link>

      {/* Product Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-transparent">
            <Image
              src={product.images[0] || '/images/placeholder-product.jpg'}
              alt={product.name}
              fill
              className="object-contain"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
              {product.images.slice(1, 5).map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg overflow-hidden bg-transparent cursor-pointer hover:ring-2 hover:ring-primary transition-all min-h-[60px]"
                >
                  <Image
                    src={image}
                    alt={`${product.name} - ${index + 2}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 33vw, 25vw"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-lg text-muted-foreground mb-6">
            {shortDescription}
          </p>

          {/* Key Specs Preview */}
          <GlassCard className="mb-6">
            <h3 className="font-semibold mb-4">{t('specs')}</h3>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {product.keySpecs.slice(0, 6).map((spec, index) => (
                <div key={index} className="flex flex-col">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="flex-1">
              <Link href={`/request-quote?product=${product.slug}`}>
                {t('requestQuote')}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="flex-1">
              <Link href="/book-demo">{tDetail('bookDemo')}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="highlights" className="mb-16">
        <TabsList className="w-full h-auto flex-wrap justify-start gap-2 p-2">
          <TabsTrigger value="highlights" className="min-h-[44px] px-4 sm:px-6">{t('highlights')}</TabsTrigger>
          <TabsTrigger value="specs" className="min-h-[44px] px-4 sm:px-6">{t('specs')}</TabsTrigger>
          <TabsTrigger value="downloads" className="min-h-[44px] px-4 sm:px-6">{t('downloads')}</TabsTrigger>
        </TabsList>

        <TabsContent value="highlights" className="mt-6">
          <GlassCard>
            <h3 className="font-semibold text-lg mb-4">{t('highlights')}</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{highlight}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </TabsContent>

        <TabsContent value="specs" className="mt-6">
          <GlassCard>
            <h3 className="font-semibold text-lg mb-4">{t('specs')}</h3>
            <dl className="divide-y divide-border">
              {product.keySpecs.map((spec, index) => (
                <div
                  key={index}
                  className="py-3 grid grid-cols-2 gap-4"
                >
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        </TabsContent>

        <TabsContent value="downloads" className="mt-6">
          <GlassCard>
            <h3 className="font-semibold text-lg mb-4">{t('downloads')}</h3>
            {product.downloads.length > 0 ? (
              <ul className="space-y-3">
                {product.downloads.map((download, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <span>{download.name}</span>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <a href={download.url} download>
                        <Download className="h-4 w-4" />
                      </a>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">{tDetail('noDownloads')}</p>
            )}
          </GlassCard>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">{t('relatedProducts')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.slice(0, 4).map((relatedProduct) => (
              <ProductCard
                key={relatedProduct.slug}
                product={relatedProduct}
                requestQuoteLabel={t('requestQuote')}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
