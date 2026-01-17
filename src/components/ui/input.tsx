import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-full px-4 py-2.5 text-sm sm:text-base",
        "bg-[rgba(255,255,255,0.06)] backdrop-blur-sm",
        "border border-[rgba(255,255,255,0.12)]",
        "text-foreground placeholder:text-muted-foreground",
        "transition-all duration-200 outline-none",
        "focus-visible:border-[rgba(212,117,75,0.5)] focus-visible:ring-1 focus-visible:ring-[rgba(212,117,75,0.3)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "aria-invalid:border-[#E5484D] aria-invalid:ring-1 aria-invalid:ring-[rgba(229,72,77,0.3)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
