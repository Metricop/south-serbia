import { Link } from '@/i18n/navigation';
import { type LucideIcon } from 'lucide-react';
import { GlassCard } from './glass-card';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  className?: string;
}

export function CategoryCard({
  title,
  description,
  icon: Icon,
  href,
  className,
}: CategoryCardProps) {
  return (
    <Link href={href} className={cn('block group', className)}>
      <GlassCard hover className="h-full">
        <div className="flex flex-col items-start gap-4">
          <div className="p-3 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] text-[#D4754B] group-hover:bg-[rgba(212,117,75,0.2)] group-hover:border-[rgba(212,117,75,0.4)] transition-all duration-200">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-[#EAE2DE] group-hover:text-[#D4754B] transition-colors">
              {title}
            </h3>
            <p className="mt-2 text-sm text-[#6B6662] line-clamp-2">
              {description}
            </p>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
