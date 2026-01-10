import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const pillButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-[#D4754B] to-[#DA8F65] text-[#0F0F12] shadow-[0_4px_16px_rgba(212,117,75,0.3)] hover:shadow-[0_6px_24px_rgba(212,117,75,0.4)] hover:-translate-y-0.5 active:translate-y-0',
        secondary:
          'bg-[rgba(255,255,255,0.06)] backdrop-blur-sm border border-[rgba(255,255,255,0.12)] text-foreground hover:bg-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.2)]',
        ghost:
          'text-muted-foreground hover:bg-[rgba(255,255,255,0.08)] hover:text-foreground',
        outline:
          'border border-[rgba(255,255,255,0.12)] bg-transparent text-foreground hover:bg-[rgba(255,255,255,0.06)]',
        danger:
          'bg-[#E5484D] text-white shadow-[0_4px_16px_rgba(229,72,77,0.3)] hover:bg-[#DC3D43] hover:shadow-[0_6px_24px_rgba(229,72,77,0.4)]',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        default: 'h-11 px-6',
        lg: 'h-12 px-8 text-base',
        xl: 'h-14 px-10 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface PillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof pillButtonVariants> {
  asChild?: boolean;
}

const PillButton = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(pillButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
PillButton.displayName = 'PillButton';

export { PillButton, pillButtonVariants };
