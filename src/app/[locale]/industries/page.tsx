import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import {
  Building2,
  MapPin,
  Route,
  Mountain,
  Waves,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { categoryLabels, type ProductCategory } from '@/types/product';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'industries' });
  return { title: t('title'), description: t('subtitle') };
}

const industries = [
  {
    key: 'construction',
    icon: Building2,
    products: ['gnss-rtk', 'total-stations', 'levels'],
  },
  {
    key: 'cadastre',
    icon: MapPin,
    products: ['gnss-rtk', 'total-stations', 'levels'],
  },
  {
    key: 'hydro',
    icon: Waves,
    products: ['marine', 'gnss-rtk'],
  },
  {
    key: 'infrastructure',
    icon: Route,
    products: ['gnss-rtk', 'total-stations', 'lidar'],
  },
  {
    key: 'mining',
    icon: Mountain,
    products: ['gnss-rtk', 'lidar', 'total-stations'],
  },
  {
    key: 'geodetic',
    icon: Compass,
    products: ['gnss-rtk', 'total-stations', 'controllers'],
  },
];

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('industries');

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="space-y-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            const isEven = index % 2 === 0;

            return (
              <GlassCard
                key={industry.key}
                id={industry.key}
                className="scroll-mt-24"
              >
                <div
                  className={`flex flex-col lg:flex-row gap-8 ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h2 className="text-2xl font-bold">
                        {t(`${industry.key}.title`)}
                      </h2>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      {t(`${industry.key}.description`)}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {industry.products.map((product) => (
                        <Link
                          key={product}
                          href={`/products?category=${product}`}
                          className="px-3 py-1 text-sm bg-secondary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {categoryLabels[product as ProductCategory][locale === 'sr-Latn' ? 'sr' : 'en']}
                        </Link>
                      ))}
                    </div>
                    <Button asChild>
                      <Link href="/request-quote">
                        {t('requestQuote')}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <div className="lg:w-1/3 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-24 w-24 text-primary/50" />
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
