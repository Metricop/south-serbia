import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const iconChipVariants = cva(
  'inline-flex items-center justify-center rounded-2xl transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'bg-[rgba(212,117,75,0.15)] text-[#D4754B] hover:bg-[rgba(212,117,75,0.25)]',
        muted: 'bg-[rgba(255,255,255,0.06)] text-muted-foreground hover:bg-[rgba(255,255,255,0.1)]',
        glass: 'bg-[rgba(255,255,255,0.06)] backdrop-blur-sm border border-[rgba(255,255,255,0.12)] text-foreground',
      },
      size: {
        sm: 'p-2',
        default: 'p-3',
        lg: 'p-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface IconChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof iconChipVariants> {}

const IconChip = React.forwardRef<HTMLDivElement, IconChipProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        className={cn(iconChipVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
IconChip.displayName = 'IconChip';

export { IconChip, iconChipVariants };
