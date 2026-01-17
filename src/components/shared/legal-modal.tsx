'use client';

import { useTranslations } from 'next-intl';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'cookies';
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LegalModal({ type, open, onOpenChange }: LegalModalProps) {
  const t = useTranslations('legal');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] bg-[#1E1C1D] border-[rgba(255,255,255,0.1)]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">
            {t(`${type}.title`)}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            {type === 'privacy' && <PrivacyContent t={t} />}
            {type === 'terms' && <TermsContent t={t} />}
            {type === 'cookies' && <CookiesContent t={t} />}
          </div>
        </ScrollArea>
        <p className="text-xs text-muted-foreground pt-4 border-t border-[rgba(255,255,255,0.06)]">
          {t(`${type}.lastUpdated`)}
        </p>
      </DialogContent>
    </Dialog>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-base font-semibold text-foreground mt-6 mb-2">{children}</h3>;
}

function PrivacyContent({ t }: { t: ReturnType<typeof useTranslations<'legal'>> }) {
  return (
    <>
      <p>{t('privacy.intro')}</p>

      <SectionTitle>{t('privacy.sections.dataCollection.title')}</SectionTitle>
      <p>{t('privacy.sections.dataCollection.content')}</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>{t('privacy.sections.dataCollection.items.contact')}</li>
        <li>{t('privacy.sections.dataCollection.items.technical')}</li>
        <li>{t('privacy.sections.dataCollection.items.usage')}</li>
      </ul>

      <SectionTitle>{t('privacy.sections.dataUse.title')}</SectionTitle>
      <p>{t('privacy.sections.dataUse.content')}</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>{t('privacy.sections.dataUse.items.service')}</li>
        <li>{t('privacy.sections.dataUse.items.communication')}</li>
        <li>{t('privacy.sections.dataUse.items.improvement')}</li>
        <li>{t('privacy.sections.dataUse.items.legal')}</li>
      </ul>

      <SectionTitle>{t('privacy.sections.dataSharing.title')}</SectionTitle>
      <p>{t('privacy.sections.dataSharing.content')}</p>

      <SectionTitle>{t('privacy.sections.dataSecurity.title')}</SectionTitle>
      <p>{t('privacy.sections.dataSecurity.content')}</p>

      <SectionTitle>{t('privacy.sections.rights.title')}</SectionTitle>
      <p>{t('privacy.sections.rights.content')}</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>{t('privacy.sections.rights.items.access')}</li>
        <li>{t('privacy.sections.rights.items.correction')}</li>
        <li>{t('privacy.sections.rights.items.deletion')}</li>
        <li>{t('privacy.sections.rights.items.objection')}</li>
      </ul>

      <SectionTitle>{t('privacy.sections.contact.title')}</SectionTitle>
      <p>{t('privacy.sections.contact.content')}</p>
    </>
  );
}

function TermsContent({ t }: { t: ReturnType<typeof useTranslations<'legal'>> }) {
  return (
    <>
      <p>{t('terms.intro')}</p>

      <SectionTitle>{t('terms.sections.acceptance.title')}</SectionTitle>
      <p>{t('terms.sections.acceptance.content')}</p>

      <SectionTitle>{t('terms.sections.services.title')}</SectionTitle>
      <p>{t('terms.sections.services.content')}</p>

      <SectionTitle>{t('terms.sections.products.title')}</SectionTitle>
      <p>{t('terms.sections.products.content')}</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>{t('terms.sections.products.items.availability')}</li>
        <li>{t('terms.sections.products.items.pricing')}</li>
        <li>{t('terms.sections.products.items.warranty')}</li>
      </ul>

      <SectionTitle>{t('terms.sections.intellectualProperty.title')}</SectionTitle>
      <p>{t('terms.sections.intellectualProperty.content')}</p>

      <SectionTitle>{t('terms.sections.liability.title')}</SectionTitle>
      <p>{t('terms.sections.liability.content')}</p>

      <SectionTitle>{t('terms.sections.governing.title')}</SectionTitle>
      <p>{t('terms.sections.governing.content')}</p>

      <SectionTitle>{t('terms.sections.changes.title')}</SectionTitle>
      <p>{t('terms.sections.changes.content')}</p>

      <SectionTitle>{t('terms.sections.contact.title')}</SectionTitle>
      <p>{t('terms.sections.contact.content')}</p>
    </>
  );
}

function CookiesContent({ t }: { t: ReturnType<typeof useTranslations<'legal'>> }) {
  return (
    <>
      <p>{t('cookies.intro')}</p>

      <SectionTitle>{t('cookies.sections.what.title')}</SectionTitle>
      <p>{t('cookies.sections.what.content')}</p>

      <SectionTitle>{t('cookies.sections.types.title')}</SectionTitle>
      <p>{t('cookies.sections.types.content')}</p>
      <ul className="list-disc pl-5 space-y-2 mt-2">
        <li>
          <strong className="text-foreground">{t('cookies.sections.types.items.essential.name')}</strong>
          <br />{t('cookies.sections.types.items.essential.description')}
        </li>
        <li>
          <strong className="text-foreground">{t('cookies.sections.types.items.analytics.name')}</strong>
          <br />{t('cookies.sections.types.items.analytics.description')}
        </li>
        <li>
          <strong className="text-foreground">{t('cookies.sections.types.items.functional.name')}</strong>
          <br />{t('cookies.sections.types.items.functional.description')}
        </li>
      </ul>

      <SectionTitle>{t('cookies.sections.management.title')}</SectionTitle>
      <p>{t('cookies.sections.management.content')}</p>

      <SectionTitle>{t('cookies.sections.thirdParty.title')}</SectionTitle>
      <p>{t('cookies.sections.thirdParty.content')}</p>

      <SectionTitle>{t('cookies.sections.contact.title')}</SectionTitle>
      <p>{t('cookies.sections.contact.content')}</p>
    </>
  );
}
