export type NewsCategory = 'product' | 'event' | 'company' | 'industry';

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: NewsCategory;
  image: string;
  date: string;
  author?: string;
}
