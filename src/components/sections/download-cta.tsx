'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { GlassCard } from '@/components/shared/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileDown, Book } from 'lucide-react';

export function DownloadCTA() {
  const t = useTranslations('downloadCta');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just log the email - in production would handle newsletter signup
    console.log('Newsletter signup:', email);
    // Would redirect to download after signup
    window.open('/downloads/south-catalogue-2026.pdf', '_blank');
    setEmail('');
  };

  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <GlassCard className="max-w-4xl mx-auto text-center" padding="lg">
          <div className="inline-flex p-5 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] text-[#D4754B] mb-6">
            <Book className="h-12 w-12" />
          </div>

          <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground">
            {t('title')}
          </h2>

          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            {t('subtitle')}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
            <Input
              type="email"
              placeholder={t('emailPlaceholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">
              <FileDown className="mr-2 h-4 w-4" />
              {t('cta')}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground">
            <a
              href="/downloads/south-catalogue-2026.pdf"
              download
              className="underline hover:text-[#D4754B] transition-colors"
            >
              {t('orDownload')}
            </a>
          </p>
        </GlassCard>
      </div>
    </section>
  );
}
