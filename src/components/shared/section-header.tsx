import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-8 sm:mb-12', centered && 'text-center', className)}>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl text-[#111111] dark:text-[#F5F5F5]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#4B5563] dark:text-[#A1A1AA] max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
