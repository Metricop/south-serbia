import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none transition-all duration-200 overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[rgba(212,117,75,0.15)] text-[#D4754B] [a&]:hover:bg-[rgba(212,117,75,0.25)]",
        secondary:
          "border-transparent bg-[rgba(255,255,255,0.08)] text-muted-foreground [a&]:hover:bg-[rgba(255,255,255,0.12)]",
        destructive:
          "border-transparent bg-[rgba(229,72,77,0.15)] text-[#E5484D] [a&]:hover:bg-[rgba(229,72,77,0.25)]",
        outline:
          "border-[rgba(255,255,255,0.12)] bg-transparent text-foreground [a&]:hover:bg-[rgba(255,255,255,0.06)]",
        success:
          "border-transparent bg-[rgba(76,175,80,0.15)] text-[#4CAF50] [a&]:hover:bg-[rgba(76,175,80,0.25)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
