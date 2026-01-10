import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import {
  BookOpen,
  Video,
  HelpCircle,
  Shield,
  Wrench,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'support' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('support');

  const knowledgeItems = [
    { key: 'gettingStarted', icon: BookOpen },
    { key: 'tutorials', icon: Video },
    { key: 'troubleshooting', icon: HelpCircle },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        {/* Knowledge Base */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">{t('knowledgeBase.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {knowledgeItems.map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.key} hover>
                  <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {t(`knowledgeBase.${item.key}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`knowledgeBase.${item.key}.description`)}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Warranty & Service */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <GlassCard id="warranty">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Shield className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold">{t('warranty.title')}</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              {t('warranty.description')}
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Standard 2-year warranty on all SOUTH products</li>
              <li>Extended warranty options available</li>
              <li>Original spare parts guaranteed</li>
              <li>Certified repair technicians</li>
            </ul>
          </GlassCard>

          <GlassCard id="service">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Wrench className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold">{t('service.title')}</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              {t('service.description')}
            </p>
            <Button asChild>
              <Link href="/contact">{t('service.cta')}</Link>
            </Button>
          </GlassCard>
        </div>

        {/* Contact Support */}
        <GlassCard>
          <h2 className="text-xl font-bold mb-6">{t('contact.title')}</h2>
          <p className="text-muted-foreground mb-6">
            {t('contact.description')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{t('contact.phone')}</p>
                <p className="font-medium">+381 11 123 4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{t('contact.email')}</p>
                <p className="font-medium">support@south.rs</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{t('contact.hours')}</p>
                <p className="font-medium">Mon-Fri: 09:00-17:00</p>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
