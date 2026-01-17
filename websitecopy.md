# Metricop Website Clone - Superprompt

## Project Overview
Create a professional **single-page (one-pager)** B2B surveying equipment website for **Metricop** - a company specializing in surveying and mapping equipment distribution. The design should convey trust, professionalism, and technical expertise while maintaining a clean, modern aesthetic. All content will be on one scrollable page with smooth anchor navigation.

---

## Tech Stack

```
Framework: Next.js 15.x with App Router
Language: TypeScript (strict mode)
Styling: Tailwind CSS v4.x
Components: shadcn/ui (Radix primitives)
Icons: lucide-react
i18n: next-intl (multi-language support)
Typography: next/font (Inter + Roboto)
Animations: GSAP with ScrollTrigger
Forms: React Hook Form + Zod validation
Smooth Scroll: Native CSS scroll-behavior or GSAP ScrollToPlugin
```

---

## Design System

### Color Palette

#### Primary Colors
```css
--primary-blue: #0296EC;          /* Main accent color - CTAs, links, highlights */
--primary-blue-hover: #027AC0;    /* Darker blue for hover states */
--primary-blue-light: #E8F4FD;    /* Light blue for backgrounds/accents */
```

#### Neutral Colors
```css
--dark-charcoal: #2C2D2E;         /* Primary text, dark backgrounds, buttons */
--dark-charcoal-hover: #1B1B1C;   /* Hover state for dark elements */
--text-primary: #2C2D2E;          /* Main body text */
--text-secondary: #666666;        /* Secondary/muted text */
--text-muted: #AAAEB6;            /* Footer links, subtle text */
--border-gray: #868D94;           /* Borders, dividers */
```

#### Background Colors
```css
--bg-light: #F6F6F6;              /* Page background */
--bg-white: #FFFFFF;              /* Card backgrounds */
--bg-dark: #2C2D2E;               /* Footer, dark sections */
```

#### Status Colors
```css
--sale-red: #C62A32;              /* Sale badges */
--preorder-gray: #666666;         /* Preorder badges */
--success-green: #22C55E;         /* Success states */
--warning-orange: #F59E0B;        /* Warning states */
```

### Typography

```css
/* Headings - Inter */
font-family: 'Inter', sans-serif;
font-weight: 600;

/* Body - Roboto */
font-family: 'Roboto', sans-serif;
font-weight: 400 | 500 | 600;

/* Font Sizes */
--text-xs: 0.75rem;      /* 12px */
--text-sm: 0.875rem;     /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg: 1.125rem;     /* 18px */
--text-xl: 1.25rem;      /* 20px */
--text-2xl: 1.5rem;      /* 24px */
--text-3xl: 1.875rem;    /* 30px */
--text-4xl: 2.25rem;     /* 36px */
--text-5xl: 3rem;        /* 48px */
--text-6xl: 3.75rem;     /* 60px */
```

### Spacing & Layout

```css
--max-width: 1280px;              /* Maximum content width */
--section-padding: 80px 0;        /* Vertical section padding */
--container-padding: 0 24px;      /* Horizontal container padding */
--card-gap: 24px;                 /* Gap between cards */
--block-border-radius: 16px;      /* Cards, containers */
--button-border-radius: 25px;     /* Pill-shaped buttons */
```

### Shadows

```css
--shadow-sm: 0px 2px 4px rgba(0, 0, 0, 0.05);
--shadow-md: 0px 4px 6px rgba(0, 0, 0, 0.08);
--shadow-lg: 0px 8px 16px rgba(0, 0, 0, 0.1);
--shadow-xl: 0px 12px 24px rgba(0, 0, 0, 0.12);
```

---

## Component Specifications

### Navigation (One-Pager Style)

#### Top Utility Bar
- Background: `#2C2D2E` (dark)
- Text: White
- Links: Email, Phone, LinkedIn icon
- Height: 40px
- Font size: 14px

#### Main Navigation
- Background: `#FFFFFF`
- Height: 70px
- **Fixed/Sticky** on scroll (essential for one-pager)
- Logo on left
- **Anchor links** center-aligned (scroll to sections):
  - Products → #products
  - About → #about
  - Why Us → #why-us
  - Testimonials → #testimonials
  - Contact → #contact
- Right side: Request Quote Button (scrolls to contact form)
- **Active state indicator** for current section (highlight nav item based on scroll position)

#### Smooth Scroll Behavior
```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 110px; /* Account for sticky header */
}
```

### Buttons

#### Primary Button (Blue)
```css
background: #0296EC;
color: #FFFFFF;
padding: 12px 32px;
border-radius: 25px;
font-weight: 600;
transition: all 0.2s ease;

&:hover {
  background: #027AC0;
  transform: translateY(-2px);
  box-shadow: 0px 4px 12px rgba(2, 150, 236, 0.3);
}
```

#### Secondary Button (Dark)
```css
background: #2C2D2E;
color: #FFFFFF;
padding: 12px 32px;
border-radius: 25px;
font-weight: 600;
transition: all 0.2s ease;

&:hover {
  background: #1B1B1C;
}
```

#### Outline Button
```css
background: transparent;
color: #2C2D2E;
border: 2px solid #2C2D2E;
padding: 10px 30px;
border-radius: 25px;
font-weight: 600;
transition: all 0.2s ease;

&:hover {
  background: #2C2D2E;
  color: #FFFFFF;
}
```

### Cards

#### Product Card
```css
background: #FFFFFF;
border-radius: 16px;
box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.08);
padding: 24px;
transition: all 0.3s ease;

&:hover {
  transform: translateY(-4px);
  box-shadow: 0px 8px 24px rgba(0, 0, 0, 0.12);
}
```

#### Category Card
- Large thumbnail image (aspect ratio 4:3)
- Title overlay at bottom
- Blue accent on hover
- Scale effect on hover (1.02)

### Badges

```css
/* Sale Badge */
.badge-sale {
  background: #C62A32;
  color: #FFFFFF;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

/* New Badge */
.badge-new {
  background: #0296EC;
  color: #FFFFFF;
}

/* Preorder Badge */
.badge-preorder {
  background: #666666;
  color: #FFFFFF;
}
```

---

## Page Sections (Single Page Flow)

All sections flow vertically on one page. Each section has an `id` attribute for anchor navigation.

### 1. Hero Section (`#hero`)
- Full viewport height (100vh)
- Background: Video or high-quality image with dark overlay (60% opacity)
- Centered content with max-width 800px
- Large heading (48-60px) in white
- Subheading in light gray
- Two CTA buttons:
  - "Browse Equipment" → scrolls to #products
  - "Request a Quote" → scrolls to #contact
- Subtle scroll indicator at bottom (animated chevron)
- Fade-in animation on load

### 2. Product Categories Grid (`#products`)
- Section title: "Our Equipment"
- 3-column grid on desktop, 2 on tablet, 1 on mobile
- Category cards with images:
  - Total Stations
  - GPS/GNSS Receivers
  - Laser Scanners / LiDAR
  - Drones & UAV
  - Data Collectors
  - Surveying Accessories
- Hover effects with blue accent border
- Stagger animation on scroll

### 3. About / Company Overview (`#about`)
- Two-column layout: Image left, text right
- Company description and mission
- Key statistics (years in business, customers served, countries)
- Optional: Team photo or office image

### 4. Why Choose Us / Trust Section (`#why-us`)
- Section title: "Why Choose Metricop"
- 2x3 grid of feature cards
- Icon (blue) + Title + Description
- Features:
  1. Expert Support - 24/7 technical assistance
  2. Fast Shipping - Free worldwide delivery
  3. Warranty - 2-year manufacturer warranty
  4. Quality - Certified equipment only
  5. Experience - 20+ years in industry
  6. Partnership - Authorized dealer network
- Subtle hover lift effect

### 5. Featured Products Showcase (`#featured`)
- Section title: "Featured Equipment"
- 4-column product grid (3 on tablet, 2 on mobile)
- Product cards with:
  - Product image
  - Title
  - Brief description
  - "Learn More" button (opens modal or scrolls to contact)
- Optional: Horizontal scroll on mobile

### 6. Testimonials (`#testimonials`)
- Section title: "What Our Clients Say"
- Light gray background for contrast
- 3-column grid on desktop, carousel on mobile
- Quote cards with:
  - Quote text in larger font
  - Author name and company
  - Star rating
  - Company logo (optional)

### 7. Partners / Trusted By
- Logo ticker/marquee (infinite horizontal scroll)
- Grayscale logos that colorize on hover
- "Trusted by leading companies" heading
- No section ID needed (visual element)

### 8. Contact / Request Quote (`#contact`)
- Section title: "Get In Touch"
- Two-column layout:
  - Left: Contact form (Name, Email, Phone, Company, Message)
  - Right: Contact information + Map
- Form validation with Zod
- Success/error states
- Blue gradient accent or dark background for contrast

### 9. Footer
- Background: `#2C2D2E`
- 4-column layout:
  - Column 1: Logo + Description + Social icons
  - Column 2: Quick Links (anchor links to sections)
  - Column 3: Products (anchor links to #products)
  - Column 4: Contact Info
- Bottom bar with copyright + legal links
- White headings, gray links

---

## Animations & Motion

### GSAP ScrollTrigger Animations

```javascript
// Fade up on scroll
gsap.from(element, {
  y: 50,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: element,
    start: "top 85%",
    once: true
  }
});

// Stagger children
gsap.from(children, {
  y: 40,
  opacity: 0,
  duration: 0.6,
  stagger: 0.1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: parent,
    start: "top 80%",
    once: true
  }
});

// Scale in
gsap.from(element, {
  scale: 0.9,
  opacity: 0,
  duration: 0.7,
  ease: "power3.out"
});
```

### Active Navigation State (Scroll Spy)

```javascript
// Update active nav item based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
```

### Hover Effects

```css
/* Card lift */
transition: transform 0.3s ease, box-shadow 0.3s ease;
&:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

/* Button press */
&:active {
  transform: translateY(0);
}

/* Link underline */
position: relative;
&::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #0296EC;
  transition: width 0.3s ease;
}
&:hover::after {
  width: 100%;
}
```

### Hero Content Entrance

```javascript
timeline
  .from(heading, { y: 60, opacity: 0, duration: 1 })
  .from(subheading, { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
  .from(buttons, { y: 30, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4");
```

---

## Responsive Breakpoints

```css
/* Mobile first approach */
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

---

## Key Features to Implement

### Must Have (One-Pager Essentials)
- [ ] Fixed/sticky navigation with anchor links
- [ ] Smooth scroll behavior with scroll-padding
- [ ] Active navigation state (scroll spy)
- [ ] Hero section with video background
- [ ] Product categories grid
- [ ] About/company section
- [ ] Trust/features section (Why Choose Us)
- [ ] Featured products showcase
- [ ] Testimonials section
- [ ] Contact form with validation
- [ ] Footer with anchor links
- [ ] Mobile-responsive design
- [ ] GSAP scroll animations

### Nice to Have
- [ ] Multi-language support
- [ ] Back to top button (appears on scroll)
- [ ] Cookie consent banner
- [ ] Analytics integration
- [ ] Form submission to email/CRM
- [ ] Loading animation on page load

---

## File Structure (Simplified for One-Pager)

```
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx              # Single page with all sections
│   │   └── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                       # shadcn components
│   ├── layout/
│   │   ├── header.tsx            # Sticky nav with anchor links
│   │   └── footer.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── products.tsx
│   │   ├── about.tsx
│   │   ├── why-choose-us.tsx
│   │   ├── featured.tsx
│   │   ├── testimonials.tsx
│   │   ├── partners.tsx
│   │   └── contact.tsx
│   └── shared/
│       ├── product-card.tsx
│       ├── category-card.tsx
│       ├── feature-card.tsx
│       └── testimonial-card.tsx
├── data/
│   ├── products.ts
│   ├── categories.ts
│   └── testimonials.ts
├── lib/
│   └── utils.ts
├── messages/
│   ├── en.json
│   └── [other-locales].json
└── types/
    └── index.ts
```

---

## Sample Content Structure

### Hero Section
```
Headline: "Professional Surveying Equipment You Can Trust"
Subheadline: "Industry-leading GPS/GNSS receivers, total stations, and surveying supplies for professionals worldwide."
CTA 1: "Browse Equipment" → #products
CTA 2: "Request a Quote" → #contact
```

### Categories
```
1. Total Stations
2. GPS/GNSS Receivers
3. Laser Scanners / LiDAR
4. Drones & UAV
5. Data Collectors
6. Surveying Accessories
```

### Trust Features
```
1. Expert Support - 24/7 technical assistance
2. Fast Shipping - Free worldwide delivery
3. Warranty - 2-year manufacturer warranty
4. Quality - Certified equipment only
5. Experience - 20+ years in industry
6. Partnership - Authorized dealer network
```

---

## Performance Considerations

- Lazy load images below the fold
- Use next/image for optimization
- Preload hero video/image
- Preload critical fonts
- Minimize JavaScript bundle (single page = smaller chunks)
- Use CDN for static assets
- Target 90+ Lighthouse score

---

## SEO Requirements

- Semantic HTML structure with proper heading hierarchy (single H1)
- Meta title and description
- Open Graph tags
- Schema.org structured data (Organization, LocalBusiness)
- Alt text for all images
- Canonical URL

---

## Brand Voice

- Professional and authoritative
- Technical but accessible
- Trustworthy and reliable
- Solution-oriented
- Customer-focused

---

## Example Prompt for AI Generation

"Create a professional single-page B2B surveying equipment website for Metricop using Next.js 15, TypeScript, and Tailwind CSS. This is a ONE-PAGER with all content on a single scrollable page. Use a blue (#0296EC) and dark charcoal (#2C2D2E) color scheme. Include: a video hero section, product categories grid, about section, trust features (why choose us), featured products, testimonials with logo ticker, and a contact form. The navigation should be sticky with anchor links that smooth-scroll to each section, with active state highlighting based on scroll position. Implement GSAP scroll animations with fade-up and stagger effects. Use Inter for headings and Roboto for body text. Make all buttons pill-shaped (25px border radius) and cards with 16px border radius and subtle shadows. Ensure fully responsive design."
