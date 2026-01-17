import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { ContactForm } from '@/components/forms/contact-form';
import { MapWrapper } from '@/components/map-wrapper';
import { MapPin, Phone, Mail, Clock, Handshake } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <GlassCard>
              <h2 className="text-xl font-bold mb-6">{t('info.title')}</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t('info.address')}</p>
                    <p className="font-medium">
                      Bulevar Mihajla Pupina 10<br />
                      11070 Novi Beograd<br />
                      Serbia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t('info.phone')}</p>
                    <p className="font-medium">+381 11 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t('info.email')}</p>
                    <p className="font-medium">info@south.rs</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{t('info.hours')}</p>
                    <p className="font-medium">{t('info.hoursValue')}</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Dealer Inquiry */}
            <GlassCard id="partners">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Handshake className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold">{t('dealer.title')}</h2>
              </div>
              <p className="text-muted-foreground text-sm">
                {t('dealer.description')}
              </p>
            </GlassCard>
          </div>

          {/* Contact Form */}
          <GlassCard>
            <h2 className="text-xl font-bold mb-6">{t('form.title')}</h2>
            <ContactForm />
          </GlassCard>
        </div>

        {/* Map */}
        <GlassCard className="p-0 overflow-hidden">
          <MapWrapper />
        </GlassCard>
      </div>
    </section>
  );
}
