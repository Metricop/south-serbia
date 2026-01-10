import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { QuoteForm } from '@/components/forms/quote-form';
import { CheckCircle } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'requestQuote' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function RequestQuotePage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { product } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations('requestQuote');

  const benefits = [
    'Free consultation with our experts',
    'Customized solutions for your needs',
    'Competitive pricing and financing options',
    'Fast response within 24 hours',
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Benefits */}
          <div className="lg:col-span-1">
            <GlassCard>
              <h3 className="font-semibold text-lg mb-4">Why request a quote?</h3>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <GlassCard>
              <QuoteForm defaultProduct={product} />
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
