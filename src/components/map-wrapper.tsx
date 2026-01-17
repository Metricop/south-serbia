'use client';

import dynamic from 'next/dynamic';

const ContactMap = dynamic(() => import('@/components/contact-map'), {
  ssr: false,
  loading: () => (
    <div className="h-[250px] sm:h-[300px] lg:h-[400px] bg-muted rounded-xl flex items-center justify-center">
      <span className="text-muted-foreground">Loading map...</span>
    </div>
  ),
});

export function MapWrapper() {
  return <ContactMap />;
}
