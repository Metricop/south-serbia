import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#d91f20] to-[#e54647] text-white shadow-[0_4px_16px_rgba(217,31,32,0.3)] hover:shadow-[0_6px_24px_rgba(217,31,32,0.4)] hover:-translate-y-0.5 active:translate-y-0",
        destructive:
          "bg-[#E5484D] text-white shadow-[0_4px_16px_rgba(229,72,77,0.3)] hover:bg-[#DC3D43] hover:shadow-[0_6px_24px_rgba(229,72,77,0.4)]",
        outline:
          "border border-[rgba(255,255,255,0.15)] bg-transparent text-[#EAE2DE] hover:bg-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.25)]",
        secondary:
          "bg-[rgba(255,255,255,0.08)] backdrop-blur-sm border border-[rgba(255,255,255,0.12)] text-[#EAE2DE] hover:bg-[rgba(255,255,255,0.14)] hover:border-[rgba(255,255,255,0.24)]",
        ghost:
          "text-[#A39E9A] hover:bg-[rgba(255,255,255,0.08)] hover:text-[#EAE2DE]",
        link: "text-[#d91f20] underline-offset-4 hover:underline",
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
