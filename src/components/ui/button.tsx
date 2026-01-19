import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        // Primary red button - high contrast
        default: "bg-[#B91C1C] text-white shadow-md hover:bg-[#991B1B] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
        destructive:
          "bg-[#DC2626] text-white shadow-md hover:bg-[#B91C1C] hover:shadow-lg",
        // Outline - dark border in light mode, light border in dark mode
        outline:
          "border-2 border-[#1F2937] bg-transparent text-[#1F2937] hover:bg-[#1F2937] hover:text-white dark:border-[rgba(255,255,255,0.3)] dark:text-[#F5F5F5] dark:hover:bg-[rgba(255,255,255,0.1)] dark:hover:border-[rgba(255,255,255,0.5)]",
        // Secondary - visible gray background
        secondary:
          "bg-[#F1F5F9] border border-[#D1D5DB] text-[#1F2937] hover:bg-[#E2E8F0] hover:border-[#9CA3AF] dark:bg-[rgba(255,255,255,0.1)] dark:border-[rgba(255,255,255,0.15)] dark:text-[#F5F5F5] dark:hover:bg-[rgba(255,255,255,0.15)]",
        // Ghost - subtle hover
        ghost:
          "text-[#374151] hover:bg-[#F1F5F9] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:bg-[rgba(255,255,255,0.08)] dark:hover:text-[#F5F5F5]",
        link: "text-[#B91C1C] underline-offset-4 hover:underline dark:text-[#EF4444]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-11 px-6",
        xl: "h-12 px-8 text-base",
        "2xl": "h-14 px-10 text-lg",
        "3xl": "h-16 px-12 text-xl",
        icon: "size-10",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
