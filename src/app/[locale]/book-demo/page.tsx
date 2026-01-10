import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { DemoForm } from '@/components/forms/demo-form';
import { MapPin, Video, Users } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'bookDemo' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function BookDemoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('bookDemo');

  const demoTypes = [
    {
      icon: MapPin,
      title: 'On-site Demo',
      description: 'We come to your location with equipment for hands-on testing',
    },
    {
      icon: Users,
      title: 'Showroom Visit',
      description: 'Visit our Belgrade showroom for a comprehensive demonstration',
    },
    {
      icon: Video,
      title: 'Online Presentation',
      description: 'Join a video call for product presentations and Q&A',
    },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Demo Types */}
          <div className="lg:col-span-1 space-y-4">
            {demoTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <GlassCard key={index}>
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{type.title}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <GlassCard>
              <DemoForm />
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
