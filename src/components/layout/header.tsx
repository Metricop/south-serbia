'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { ThemeToggle } from './theme-toggle';
import { LocaleSwitcher } from './locale-switcher';
import { cn } from '@/lib/utils';
import Image from 'next/image';

// Top bar navigation items
const topNavigation = [
  { key: 'news', href: '/news' },
  { key: 'downloads', href: '/downloads' },
  { key: 'support', href: '/support' },
];

// Main navigation items
const mainNavigation = [
  { key: 'products', href: '/products' },
  { key: 'solutions', href: '/solutions' },
  { key: 'industries', href: '/industries' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
];

// All navigation for mobile
const allNavigation = [
  { key: 'products', href: '/products' },
  { key: 'solutions', href: '/solutions' },
  { key: 'industries', href: '/industries' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
  { key: 'news', href: '/news' },
  { key: 'downloads', href: '/downloads' },
  { key: 'support', href: '/support' },
];

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar - Dark with white text */}
      <div className="bg-[#1a1a1a] border-b border-[rgba(255,255,255,0.08)]">
        <div className="section-container">
          <div className="flex h-9 items-center justify-between">
            {/* Left side - Top navigation links + Language */}
            <div className="hidden md:flex items-center gap-6">
              {topNavigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      'text-xs font-medium transition-colors duration-200',
                      isActive
                        ? 'text-[#d91f20]'
                        : 'text-[#a0a0a0] hover:text-white'
                    )}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
              <div className="border-l border-[rgba(255,255,255,0.15)] pl-6">
                <LocaleSwitcher />
              </div>
            </div>

            {/* Right side - Theme toggle (optional, can be moved) */}
            <div className="hidden md:flex items-center">
              <ThemeToggle />
            </div>

            {/* Mobile - just show language */}
            <div className="flex md:hidden items-center gap-4 w-full justify-between">
              <LocaleSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Light background */}
      <div className="bg-[rgb(244,246,252)] border-b border-[rgba(0,0,0,0.08)]">
        <div className="section-container">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Image
                src="/images/head_logo.png"
                alt="SOUTH Serbia"
                width={140}
                height={40}
                className="h-8 w-auto object-contain"
                priority
              />
              <span className="text-lg font-semibold text-[#333]">
                {locale === 'sr-Latn' ? 'Srbija' : 'Serbia'}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {mainNavigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
                      isActive
                        ? 'bg-[rgba(217,31,32,0.1)] text-[#d91f20]'
                        : 'text-[#333] hover:text-[#111] hover:bg-[rgba(0,0,0,0.05)]'
                    )}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="outline" size="sm" asChild className="border-[#333] text-[#333] hover:bg-[#333] hover:text-white">
                <Link href="/book-demo">{t('bookDemo')}</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/request-quote">{t('requestQuote')}</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <div className="flex lg:hidden items-center gap-2">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-[#333] hover:bg-[rgba(0,0,0,0.05)]">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[85vw] max-w-[400px] bg-[#0F0F12] border-l border-[rgba(255,255,255,0.08)]"
                >
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <div className="flex flex-col gap-4 mt-8">
                    <nav className="flex flex-col gap-2">
                      {allNavigation.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                        return (
                          <Link
                            key={item.key}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              'px-4 py-3 text-base font-medium rounded-full transition-all duration-200',
                              isActive
                                ? 'bg-[rgba(217,31,32,0.15)] text-[#d91f20]'
                                : 'text-[#A39E9A] hover:text-[#EAE2DE] hover:bg-[rgba(255,255,255,0.06)]'
                            )}
                          >
                            {t(item.key)}
                          </Link>
                        );
                      })}
                    </nav>
                    <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[rgba(255,255,255,0.08)]">
                      <Button variant="secondary" asChild className="w-full">
                        <Link href="/book-demo" onClick={() => setMobileOpen(false)}>
                          {t('bookDemo')}
                        </Link>
                      </Button>
                      <Button asChild className="w-full">
                        <Link href="/request-quote" onClick={() => setMobileOpen(false)}>
                          {t('requestQuote')}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
