import { Link } from '@/i18n/navigation';
import { type LucideIcon, ArrowRight } from 'lucide-react';
import { GlassCard } from './glass-card';
import { cn } from '@/lib/utils';

interface IndustryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  className?: string;
}

export function IndustryCard({
  title,
  description,
  icon: Icon,
  href,
  className,
}: IndustryCardProps) {
  return (
    <Link href={href} className={cn('block group', className)}>
      <GlassCard hover className="h-full">
        <div className="flex items-start gap-4">
          <div className="shrink-0 p-4 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] text-[#D4754B]">
            <Icon className="h-8 w-8" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground group-hover:text-[#D4754B] transition-colors">
              {title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
            <div className="mt-3 flex items-center text-sm text-[#D4754B] opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Learn more</span>
              <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
