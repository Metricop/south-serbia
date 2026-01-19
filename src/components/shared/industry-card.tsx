import { Link } from '@/i18n/navigation';
import { type LucideIcon, ArrowRight } from 'lucide-react';
import { GlassCard } from './glass-card';
import { cn } from '@/lib/utils';

interface IndustryCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  href: string;
  learnMore?: string;
  className?: string;
}

export function IndustryCard({
  title,
  subtitle,
  description,
  icon: Icon,
  href,
  learnMore = 'Learn more',
  className,
}: IndustryCardProps) {
  return (
    <Link href={href} className={cn('block group', className)}>
      <GlassCard hover className="h-full">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="shrink-0 p-4 rounded-full bg-primary/10 border border-primary/20 text-primary">
              <Icon className="h-8 w-8" />
            </div>
            <span className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">
              {title}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-base text-foreground mb-2">
              {subtitle}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            <span>{learnMore}</span>
            <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
