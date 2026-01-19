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

### Color Palette (Light Mode - Default)
- **Background:** `#FFFFFF` (pure white)
- **Background 2:** `#F8F9FA` (elevated surfaces)
- **Foreground:** `#111111` (near black for high contrast)
- **Primary:** `#B91C1C` (SOUTH red - darker for contrast)
- **Muted foreground:** `#475569` (readable gray)
- **Border:** `#D1D5DB` (visible borders)
- **Secondary:** `#F1F5F9` (light gray backgrounds)

### Dark Mode
- **Background:** `#0F0F12` (deep charcoal)
- **Background 2:** `#1A1A1E` (elevated surfaces)
- **Foreground:** `#F5F5F5` (off-white text)
- **Primary:** `#D91F20` (SOUTH red - brighter)
- **Muted foreground:** `#A1A1AA`
- **Border:** `#2A2A2E`

### Key Design Decisions
1. **Light mode default** - Professional, high-contrast light theme (inspired by Leica Geosystems)
2. **Theme-aware components** - All components support both light and dark modes
3. **SOUTH red accents** - All interactive elements use the SOUTH brand red
4. **Pill-shaped buttons** - Rounded-full buttons throughout
5. **High contrast** - Dark text (#111111) on light backgrounds for readability
6. **Glass cards** - Solid white in light mode, glass effect in dark mode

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

### Hero Section Redesign
- **Video background** from Shopify CDN with 75% dark overlay
- **Layout restructuring**: Heading/subtitle at top, CTA buttons in middle (38% from top), category circles below (80% - 200px)
- **Category circles** with product images linking to product categories
- **Larger CTA buttons** using new `2xl` size
- **MagneticButton** wrapper for hover effects

### Why SOUTH Section
- **White icon circles** with subtle shadow for contrast
- Six trust features: Local Support, Flexible Payment, Fast Delivery, Warranty, Expertise, Partnership

### Downloads Page
- Updated with **27 actual PDF links** from Shopify CDN
- Categories: GNSS Receivers, Total Stations, Data Collectors, LiDAR, Marine/USV, Levels
- Links open in new browser tab

### Legal Modals
- Created `LegalModal` component (`src/components/shared/legal-modal.tsx`)
- **Privacy Policy**, **Terms of Service**, **Cookie Policy** content
- Full Serbian (sr-Latn) and English translations
- Integrated into footer as modal triggers

### Industries Section
- Updated with 6 industries: Construction, Cadastre, Hydro, Infrastructure, Mining, Geodetic
- New card structure with H3 subtitles for SEO
- Full translations with detailed descriptions

### Testimonials
- Updated with international clients (Germany, Italy, UAE)
- Translation-driven content structure

### Button Sizes
- Added `2xl` size: `h-14 px-10 text-lg`
- Added `3xl` size: `h-16 px-12 text-xl`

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
- Updated to SOUTH brand red (#d91f20) palette
- Updated all components to use SOUTH brand colors
- Fixed text contrast issues throughout

### Theme System Overhaul
Implemented full light/dark theme support with light mode as default:

**Light Mode (Default):**
- Pure white backgrounds (`#FFFFFF`)
- High contrast dark text (`#111111`)
- Visible borders (`#D1D5DB`)
- Solid red buttons (`#B91C1C`)
- Clean card design with subtle shadows

**Dark Mode:**
- Deep charcoal backgrounds (`#0F0F12`)
- Light text (`#F5F5F5`)
- Glass effect cards with backdrop blur
- Brighter red accents (`#D91F20`)

**Theme-aware Components:**
- Header: Dark top bar (brand), light gray main nav (`#F3F4F6`) in both themes
- Footer: `bg-muted` adapts to theme
- All section backgrounds use theme variables
- Buttons, badges, inputs all support both themes

**CategoryCard Icon Circles:**
- Light mode: Darker background (`#F5E6E6`), strong red border (`#B91C1C`, 2px)
- Dark mode: Subtle red tint background, lighter border

**ProductCard Buttons:**
- Uses `flex-wrap` for responsive layout
- Minimum width `90px` per button
- Buttons stack vertically on narrow cards

### Background System
- **Light mode:** Clean solid background via `GlowBackdrop`
- **Dark mode:** `/images/southserbia.webp` with 25% opacity and dark overlay
- Red glow effects at bottom (dark mode only)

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
- **Light mode:** Clean solid `#FFFFFF` background with subtle red gradient at bottom
- **Dark mode:** Shows southserbia.webp background image with dark overlay and red glow effects
- Used in locale layout

### Button Variants (Theme-aware)
- `default` - Solid red `#B91C1C` with white text, shadow
- `secondary` - Light: gray `#F1F5F9` with dark text | Dark: glass style with light text
- `outline` - Light: dark `#1F2937` border, fills on hover | Dark: light border
- `ghost` - Subtle hover background
- `link` - Red underline link style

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
1. **Theme system:** Light mode is default. Use `dark:` prefix for dark mode overrides
2. **Text colors:** Use theme-aware classes or explicit light/dark variants:
   - Light: `text-[#111111]` / `text-[#475569]` (muted)
   - Dark: `dark:text-[#F5F5F5]` / `dark:text-[#A1A1AA]` (muted)
3. **Header:** Top bar stays dark in both themes. Main nav uses light gray (`#F3F4F6`) in both themes
4. **Hero section:** Always has dark overlay (70%) for video visibility in both themes
5. **Glass cards:** Solid white with border in light mode, glass effect in dark mode
6. **Map:** Uses Leaflet/OpenStreetMap - Address: Generala Černjajeva 14, 18100 Niš
7. **Forms:** Use server actions with Resend email integration
8. **GSAP:** Use `gsap.context()` for cleanup - always return `ctx.revert()` in useEffect
9. **ScrollTrigger:** Use `once: true` for one-time entrance animations
10. **Locale prefix:** Set to `'always'` in routing.ts to maintain locale in URLs

## Locales
- `sr-Latn` - Serbian (Latin script) - Default
- `en` - English

Translation files are in `src/messages/`.

## Additional Files

### websitecopy.md
Superprompt for creating a Metricop-style one-pager B2B surveying equipment website. Contains:
- Complete design system (colors, typography, spacing)
- Component specifications
- One-pager section structure with anchor navigation
- GSAP animation examples
- Scroll spy implementation
- File structure for single-page app
