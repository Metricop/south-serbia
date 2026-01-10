'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { ProductCard } from '@/components/shared/product-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { products } from '@/data/products';
import { categoryLabels, type ProductCategory } from '@/types/product';
import { Search } from 'lucide-react';
import { useLocale } from 'next-intl';

interface ProductCatalogProps {
  initialCategory?: string;
  initialSearch?: string;
}

const categories: ProductCategory[] = [
  'gnss-rtk',
  'total-stations',
  'levels',
  'controllers',
  'marine',
  'drones',
  'lidar',
  'monitoring',
  'software',
];

export function ProductCatalog({
  initialCategory = 'all',
  initialSearch = '',
}: ProductCatalogProps) {
  const t = useTranslations('products');
  const locale = useLocale() as 'sr-Latn' | 'en';
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (category && category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerSearch) ||
          p.shortDescription.toLowerCase().includes(lowerSearch)
      );
    }

    return result;
  }, [category, search]);

  return (
    <div className="section-container">
      <SectionHeader title={t('title')} subtitle={t('subtitle')} />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder={t('filterByCategory')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allCategories')}</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {categoryLabels[cat][locale === 'sr-Latn' ? 'sr' : 'en']}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              requestQuoteLabel={t('requestQuote')}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground">{t('noProducts')}</p>
        </div>
      )}
    </div>
  );
}
