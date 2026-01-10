import { setRequestLocale, getTranslations } from 'next-intl/server';
import { ProductCatalog } from '@/components/products/product-catalog';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; search?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });

  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

export default async function ProductsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { category, search } = await searchParams;
  setRequestLocale(locale);

  return (
    <section className="py-16 lg:py-24">
      <ProductCatalog initialCategory={category} initialSearch={search} />
    </section>
  );
}
