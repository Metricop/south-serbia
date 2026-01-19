import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none transition-all duration-200 overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#FEE2E2] text-[#991B1B] dark:bg-[rgba(217,31,32,0.15)] dark:text-[#EF4444] [a&]:hover:bg-[#FECACA] dark:[a&]:hover:bg-[rgba(217,31,32,0.25)]",
        secondary:
          "border-transparent bg-[#F1F5F9] text-[#475569] dark:bg-[rgba(255,255,255,0.08)] dark:text-[#A1A1AA] [a&]:hover:bg-[#E2E8F0] dark:[a&]:hover:bg-[rgba(255,255,255,0.12)]",
        destructive:
          "border-transparent bg-[#FEE2E2] text-[#DC2626] dark:bg-[rgba(229,72,77,0.15)] dark:text-[#EF4444] [a&]:hover:bg-[#FECACA] dark:[a&]:hover:bg-[rgba(229,72,77,0.25)]",
        outline:
          "border-[#D1D5DB] bg-transparent text-[#374151] dark:border-[rgba(255,255,255,0.12)] dark:text-[#F5F5F5] [a&]:hover:bg-[#F3F4F6] dark:[a&]:hover:bg-[rgba(255,255,255,0.06)]",
        success:
          "border-transparent bg-[#DCFCE7] text-[#166534] dark:bg-[rgba(76,175,80,0.15)] dark:text-[#4ADE80] [a&]:hover:bg-[#BBF7D0] dark:[a&]:hover:bg-[rgba(76,175,80,0.25)]",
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
