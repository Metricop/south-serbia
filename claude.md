# SOUTH Serbia Website - Project Context

## Overview
Marketing website for SOUTH Serbia (south.rs) - the Serbian branch of SOUTH Surveying & Mapping equipment manufacturer. Built with Next.js 15, TypeScript, Tailwind CSS v4, and shadcn/ui.

## Tech Stack
- **Framework:** Next.js 15.x with App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4.x
- **Components:** shadcn/ui (Radix primitives)
- **Icons:** lucide-react
- **i18n:** next-intl (sr-Latn + en)
- **Typography:** next/font (Inter)
- **Animations:** GSAP with ScrollTrigger

## Design System

### Color Palette (Dark Mode Default)
- **Background:** `#0F0F12` (deep charcoal)
- **Background 2:** `#1E1C1D` (elevated surfaces)
- **Foreground:** `#EAE2DE` (warm cream text)
- **Primary:** `#D4754B` (warm orange - SOUTH brand)
- **Accent:** `#DA8F65` (secondary orange)
- **Muted foreground:** `rgba(234, 226, 222, 0.72)`
- **Destructive:** `#E5484D` (SOUTH red)

### Light Mode
- **Background:** `#FAF9F8`
- **Foreground:** `#1E1C1D`
- **Primary:** `#C4663D`
- **Card foreground:** `#1E1C1D` (dark text on light cards)

### Key Design Decisions
1. **Glass morphism** - Cards use backdrop blur with semi-transparent backgrounds
2. **Warm orange accents** - All interactive elements use the SOUTH brand orange
3. **Theme-aware text** - Use `text-foreground` and `text-muted-foreground` for automatic theme adaptation
4. **Pill-shaped buttons** - Rounded-full buttons throughout

## Project Structure
```
src/
├── app/[locale]/          # Localized pages
├── components/
│   ├── ui/                # shadcn components (customized)
│   ├── layout/            # Header, Footer, ThemeToggle, LocaleSwitcher
│   ├── sections/          # Homepage sections (with GSAP animations)
│   ├── animations/        # Reusable GSAP animation components
│   ├── shared/            # Reusable components (GlassCard, ProductCard, etc.)
│   ├── forms/             # Quote, Demo, Contact forms
│   └── providers/         # ThemeProvider
├── data/                  # Products, downloads, FAQ, industries data
├── i18n/                  # Internationalization config
├── messages/              # Translation files (sr-Latn.json, en.json)
├── lib/                   # Utilities
└── types/                 # TypeScript types
```

## Recent Changes (January 2026)

### Animation System (GSAP + ScrollTrigger)
Added comprehensive scroll-based animations inspired by voltpile.com:

**Animation Components** (`src/components/animations/`):
- `ScrambleText` - Character scramble effect on text
- `FadeIn` - Scroll-triggered fade with direction options
- `SlideIn` - Slide animations from any direction
- `ParallaxSection` - Parallax scrolling effects
- `Ticker` - Infinite horizontal marquee (used for client logos)
- `TextReveal` - Text reveal on scroll
- `SplitText` - Character-by-character animations
- `MagneticButton` - Cursor-following magnetic hover effect
- `AnimatedCounter` - Number counting animation
- `StaggerChildren` - Staggered child element animations

**Scroll Storytelling Sections**:
- `ScrollStory` - Sticky device pinned on left, content scrolls on right
- `ProductShowcase` - Alternating left/right product layouts with parallax

**Floating Device Imagery**:
- Hero: 4 floating device images with continuous float animations
- WhySouth: Floating GNSS receiver on right side
- DownloadCTA: Floating devices on both sides

**Homepage Section Order**:
1. Hero (floating devices, magnetic buttons)
2. CategoriesGrid (stagger animations)
3. WhySouth (floating device, card scale effects)
4. ScrollStory (sticky scroll storytelling)
5. FeaturedProducts (scale/opacity animations)
6. ProductShowcase (alternating parallax layout)
7. Industries (alternating slide directions)
8. DownloadCTA (floating devices)
9. Testimonials (3D perspective, ticker logos)
10. FAQ (accordion animations)
11. FinalCTA (scale/glow effects)

### UI Refactor - Brand Colors
- Migrated from cyan/blue to warm orange palette
- Updated all components to use SOUTH brand colors
- Fixed text contrast issues throughout

### Background System
- `GlowBackdrop` component uses `/images/southserbia.webp` as main background
- 25% opacity with dark gradient overlay for text contrast
- Orange glow effects at bottom of viewport

### Text Contrast Fixes
All card components now use theme-aware classes:
- Titles: `text-foreground` (adapts to dark/light)
- Descriptions: `text-muted-foreground`
- This replaced hardcoded colors like `text-[#EAE2DE]`

### Icon Sizes (Homepage)
- Hero trust icons: `h-7 w-7`
- Category cards: `h-8 w-8`
- Why SOUTH section: `h-10 w-10`
- Industry cards: `h-8 w-8`
- Download CTA: `h-12 w-12`

## Key Components

### GlassCard (`src/components/shared/glass-card.tsx`)
```tsx
<GlassCard hover padding="md">
  {/* content */}
</GlassCard>
```

### GlowBackdrop (`src/components/ui/glow-backdrop.tsx`)
- Shows southserbia.webp background image
- Orange glow effects
- Used in locale layout

### Button Variants
- `default` - Orange gradient with dark text
- `secondary` - Glass style with light text
- `outline` - Transparent with border
- `ghost` - No background

## Image Configuration
Remote patterns configured in `next.config.ts`:
- unpkg.com
- www.southinstrument.com
- southinstrument.com
- placehold.co
- images.unsplash.com

## Build & Dev
```bash
npm run dev      # Development server
npm run build    # Production build (69 static pages)
npm run lint     # ESLint check
```

## Notes for Future Development
1. Always use `text-foreground` / `text-muted-foreground` for text that should adapt to theme
2. Keep icon sizes consistent within sections (see sizes above)
3. The header/footer use hardcoded colors because they're always on dark glass backgrounds
4. Forms use server actions with console logging (ready for email/CRM integration)
5. Map integration uses Leaflet/OpenStreetMap (free, no API key)
6. GSAP animations use `gsap.context()` for proper cleanup - always return `ctx.revert()` in useEffect
7. Use `ScrollTrigger.create()` with `once: true` for one-time entrance animations
8. Floating device images use placeholder URLs - replace with actual product images
9. For scroll-pinned elements, use `ScrollTrigger` with `pin: true` and `pinSpacing: false`

## Locales
- `sr-Latn` - Serbian (Latin script) - Default
- `en` - English

Translation files are in `src/messages/`.
