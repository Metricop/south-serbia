import { Link } from '@/i18n/navigation';
import { type LucideIcon } from 'lucide-react';
import { GlassCard } from './glass-card';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface CategoryCardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  image?: string;
  href: string;
  className?: string;
}

export function CategoryCard({
  title,
  description,
  icon: Icon,
  image,
  href,
  className,
}: CategoryCardProps) {
  return (
    <Link href={href} className={cn('block group', className)}>
      <GlassCard hover className="h-full">
        <div className="flex flex-col items-start gap-4">
          <div className="p-3 rounded-full bg-[#E8D0D0] dark:bg-[rgba(217,31,32,0.1)] border-2 border-[#B91C1C] dark:border-[rgba(217,31,32,0.3)] group-hover:bg-[#DBBFBF] dark:group-hover:bg-[rgba(217,31,32,0.2)] group-hover:border-[#991B1B] dark:group-hover:border-[rgba(217,31,32,0.5)] transition-all duration-200 overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={title}
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
            ) : Icon ? (
              <Icon className="h-8 w-8 text-[#d91f20]" />
            ) : null}
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground group-hover:text-[#d91f20] transition-colors">
              {title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
