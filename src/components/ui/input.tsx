import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-full px-4 py-2.5 text-sm sm:text-base",
        // Light mode - clean white with visible border
        "bg-white border-2 border-[#D1D5DB]",
        // Dark mode - darker background
        "dark:bg-[rgba(255,255,255,0.06)] dark:backdrop-blur-sm dark:border dark:border-[rgba(255,255,255,0.12)]",
        "text-[#111111] dark:text-[#F5F5F5] placeholder:text-[#6B7280] dark:placeholder:text-[#A1A1AA]",
        "transition-all duration-200 outline-none",
        // Focus states
        "focus-visible:border-[#B91C1C] focus-visible:ring-2 focus-visible:ring-[rgba(185,28,28,0.2)]",
        "dark:focus-visible:border-[rgba(239,68,68,0.5)] dark:focus-visible:ring-1 dark:focus-visible:ring-[rgba(239,68,68,0.3)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "aria-invalid:border-[#DC2626] aria-invalid:ring-2 aria-invalid:ring-[rgba(220,38,38,0.2)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
