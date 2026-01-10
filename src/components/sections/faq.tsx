'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqItems } from '@/data/faq';

export function FAQ() {
  const t = useTranslations();

  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <SectionHeader
          title={t('faq.title')}
          subtitle={t('faq.subtitle')}
        />

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-2xl px-6 border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] backdrop-blur-sm data-[state=open]:border-[rgba(212,117,75,0.2)] data-[state=open]:bg-[rgba(255,255,255,0.06)] transition-all duration-200"
              >
                <AccordionTrigger className="hover:no-underline text-left py-6 text-foreground hover:text-[#D4754B] [&[data-state=open]]:text-[#D4754B]">
                  {t(item.questionKey)}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground">
                  {t(item.answerKey)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
