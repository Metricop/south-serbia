import { setRequestLocale } from 'next-intl/server';
import {
  Hero,
  CategoriesGrid,
  WhySouth,
  FeaturedProducts,
  Industries,
  DownloadCTA,
  Testimonials,
  FAQ,
  FinalCTA,
} from '@/components/sections';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <CategoriesGrid />
      <WhySouth />
      <FeaturedProducts />
      <Industries />
      <DownloadCTA />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
