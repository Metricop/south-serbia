import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Link } from '@/i18n/navigation';
import {
  Compass,
  Map,
  Building2,
  Activity,
  Plane,
  Anchor,
  ArrowRight,
} from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'solutions' });
  return { title: t('title'), description: t('subtitle') };
}

const solutions = [
  { key: 'surveying', icon: Compass, href: '/products?category=gnss-rtk' },
  { key: 'mapping', icon: Map, href: '/products?category=software' },
  { key: 'construction', icon: Building2, href: '/products?category=total-stations' },
  { key: 'monitoring', icon: Activity, href: '/products?category=monitoring' },
  { key: 'uav', icon: Plane, href: '/products?category=drones' },
  { key: 'marine', icon: Anchor, href: '/products?category=marine' },
];

export default async function SolutionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('solutions');

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <Link key={solution.key} href={solution.href} className="group">
                <GlassCard hover className="h-full">
                  <div className="p-4 rounded-xl bg-primary/10 text-primary w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {t(`${solution.key}.title`)}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {t(`${solution.key}.description`)}
                  </p>
                  <div className="flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm">Learn more</span>
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
