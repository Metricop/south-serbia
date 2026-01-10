import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import {
  Award,
  Users,
  Lightbulb,
  Globe,
  Target,
} from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');

  const values = [
    { key: 'quality', icon: Award },
    { key: 'support', icon: Users },
    { key: 'innovation', icon: Lightbulb },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        {/* Intro */}
        <GlassCard className="max-w-4xl mx-auto mb-16">
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('intro')}
          </p>
        </GlassCard>

        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <GlassCard>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold">{t('mission.title')}</h2>
            </div>
            <p className="text-muted-foreground">
              {t('mission.description')}
            </p>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Globe className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold">{t('global.title')}</h2>
            </div>
            <p className="text-muted-foreground">
              {t('global.description')}
            </p>
          </GlassCard>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">{t('values.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <GlassCard key={value.key} className="text-center">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(`values.${value.key}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`values.${value.key}.description`)}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <GlassCard className="mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary">30+</p>
              <p className="text-sm text-muted-foreground mt-1">Years of Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">100+</p>
              <p className="text-sm text-muted-foreground mt-1">Countries Worldwide</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground mt-1">Customers in Serbia</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">24/7</p>
              <p className="text-sm text-muted-foreground mt-1">Support Available</p>
            </div>
          </div>
        </GlassCard>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to work with us?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Contact us today to discuss how SOUTH equipment can help your business succeed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/request-quote">Request Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
