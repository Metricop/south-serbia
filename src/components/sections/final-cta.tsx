'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

export function FinalCTA() {
  const t = useTranslations('finalCta');

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Orange gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4754B] via-[#C4684A] to-[#B85B43]" />

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] rounded-full bg-white blur-3xl" />
      </div>

      <div className="section-container relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            {t('title')}
          </h2>
          <p className="text-lg text-white/90 mb-10">
            {t('subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-[#0F0F12] text-[#EAE2DE] hover:bg-[#1E1C1D] shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
            >
              <Link href="/request-quote">{t('quote')}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50"
            >
              <Link href="/book-demo">{t('demo')}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="w-full sm:w-auto text-white hover:bg-white/10"
            >
              <a href="tel:+381111234567">
                <Phone className="mr-2 h-5 w-5" />
                {t('call')}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
