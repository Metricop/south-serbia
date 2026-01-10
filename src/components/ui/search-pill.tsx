import * as React from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchPillProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

const SearchPill = React.forwardRef<HTMLInputElement, SearchPillProps>(
  ({ className, containerClassName, ...props }, ref) => {
    return (
      <div
        className={cn(
          'relative flex items-center rounded-full',
          'bg-[rgba(255,255,255,0.06)] backdrop-blur-sm',
          'border border-[rgba(255,255,255,0.12)]',
          'focus-within:border-[rgba(212,117,75,0.5)] focus-within:ring-1 focus-within:ring-[rgba(212,117,75,0.3)]',
          'transition-all duration-200',
          containerClassName
        )}
      >
        <Search className="absolute left-4 h-4 w-4 text-muted-foreground" />
        <input
          type="search"
          className={cn(
            'w-full bg-transparent py-3 pl-11 pr-4',
            'text-sm placeholder:text-muted-foreground',
            'focus:outline-none',
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
SearchPill.displayName = 'SearchPill';

export { SearchPill };
