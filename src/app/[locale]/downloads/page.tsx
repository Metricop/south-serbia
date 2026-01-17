'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { DownloadCard } from '@/components/shared/download-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { downloads } from '@/data/downloads';
import type { DownloadType } from '@/types/download';

const types: DownloadType[] = ['brochure', 'catalogue', 'manual', 'firmware', 'software'];

export default function DownloadsPage() {
  const t = useTranslations('downloads');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredDownloads = useMemo(() => {
    if (typeFilter === 'all') return downloads;
    return downloads.filter((d) => d.type === typeFilter);
  }, [typeFilter]);

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        {/* Filter */}
        <div className="mb-8">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder={t('filterByType')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('allTypes')}</SelectItem>
              {types.map((type) => (
                <SelectItem key={type} value={type}>
                  {t(`types.${type}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredDownloads.map((download) => (
            <DownloadCard
              key={download.id}
              download={download}
              labels={{
                download: t('download'),
                version: t('version'),
                date: t('date'),
                size: t('size'),
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
