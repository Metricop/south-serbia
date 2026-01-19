import { notFound } from 'next/navigation';
import Image from 'next/image';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getNewsArticleBySlug, newsArticles } from '@/data/news';
import { GlassCard } from '@/components/shared/glass-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { ArrowLeft, Calendar, User } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getNewsArticleBySlug(slug);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('news');
  const tData = await getTranslations('newsData');
  const tCommon = await getTranslations('common');

  const article = getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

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
    <article className="py-16 lg:py-24">
      <div className="section-container max-w-4xl">
        {/* Back Link */}
        <Link
          href="/news"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('backToNews')}
        </Link>

        {/* Header */}
        <GlassCard className="mb-8">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted mb-6">
            <Image
              src={article.image}
              alt={title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>

          <div className="flex items-center gap-4 mb-4">
            <Badge>{categoryLabel}</Badge>
            <span className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(article.date).toLocaleDateString()}
            </span>
            {article.author && (
              <span className="flex items-center text-sm text-muted-foreground">
                <User className="h-4 w-4 mr-1" />
                {article.author}
              </span>
            )}
          </div>

          <h1 className="text-3xl lg:text-4xl font-bold mb-4">{title}</h1>
          <p className="text-lg text-muted-foreground">{excerpt}</p>
        </GlassCard>

        {/* Content */}
        <GlassCard>
          <div
            className="prose prose-neutral dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: formatContent(article.content) }}
          />
        </GlassCard>

        {/* CTA */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            {t('ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild>
              <Link href="/request-quote">{tCommon('requestQuote')}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">{tCommon('contactUs')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

function formatContent(content: string): string {
  // Simple markdown to HTML conversion
  return content
    .replace(/## (.*)/g, '<h2 class="text-xl font-semibold mt-6 mb-3">$1</h2>')
    .replace(/### (.*)/g, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n- (.*)/g, '<li class="ml-4">$1</li>')
    .replace(/\n\n/g, '</p><p class="mb-4">')
    .replace(/^/, '<p class="mb-4">')
    .replace(/$/, '</p>');
}
