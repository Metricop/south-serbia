import Image from 'next/image';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Badge } from '@/components/ui/badge';
import { Link } from '@/i18n/navigation';
import { getLatestNews } from '@/data/news';
import { ArrowRight, Calendar } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'news' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('news');
  const tData = await getTranslations('newsData');
  const articles = getLatestNews(20);

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => {
            // Get translated content
            let title = article.title;
            let excerpt = article.excerpt;
            try {
              const translatedTitle = tData(`${article.slug}.title`);
              const translatedExcerpt = tData(`${article.slug}.excerpt`);
              if (translatedTitle && !translatedTitle.includes(article.slug)) {
                title = translatedTitle;
              }
              if (translatedExcerpt && !translatedExcerpt.includes(article.slug)) {
                excerpt = translatedExcerpt;
              }
            } catch {
              // Keep defaults
            }

            // Get translated category
            let categoryLabel: string = article.category;
            try {
              const translatedCategory = t(`categories.${article.category}`);
              if (translatedCategory && !translatedCategory.includes('categories.')) {
                categoryLabel = translatedCategory;
              }
            } catch {
              // Keep default
            }

            return (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                className="group"
              >
                <GlassCard hover className="h-full flex flex-col">
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-muted mb-4">
                    <Image
                      src={article.image}
                      alt={title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{categoryLabel}</Badge>
                    <span className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(article.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
                    {excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>{t('readMore')}</span>
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
