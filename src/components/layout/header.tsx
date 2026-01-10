'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { ThemeToggle } from './theme-toggle';
import { LocaleSwitcher } from './locale-switcher';
import { cn } from '@/lib/utils';

const navigation = [
  { key: 'products', href: '/products' },
  { key: 'solutions', href: '/solutions' },
  { key: 'industries', href: '/industries' },
  { key: 'downloads', href: '/downloads' },
  { key: 'support', href: '/support' },
  { key: 'news', href: '/news' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
];

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Glass header background */}
      <div className="bg-[rgba(15,15,18,0.8)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.08)]">
        <div className="section-container">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex items-center">
                <span className="text-xl font-bold tracking-tight">
                  <span className="text-[#D4754B] group-hover:text-[#DA8F65] transition-colors">SOUTH</span>
                  <span className="text-[#A39E9A] ml-1.5 text-sm font-normal">
                    Serbia
                  </span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
                      isActive
                        ? 'bg-[rgba(212,117,75,0.15)] text-[#D4754B]'
                        : 'text-[#A39E9A] hover:text-[#EAE2DE] hover:bg-[rgba(255,255,255,0.06)]'
                    )}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <LocaleSwitcher />
              <ThemeToggle />
              <Button variant="secondary" size="sm" asChild>
                <Link href="/book-demo">{t('bookDemo')}</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/request-quote">{t('requestQuote')}</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <div className="flex lg:hidden items-center gap-2">
              <LocaleSwitcher />
              <ThemeToggle />
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] sm:w-[400px] bg-[#0F0F12] border-l border-[rgba(255,255,255,0.08)]"
                >
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <div className="flex flex-col gap-4 mt-8">
                    <nav className="flex flex-col gap-2">
                      {navigation.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                        return (
                          <Link
                            key={item.key}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              'px-4 py-3 text-base font-medium rounded-full transition-all duration-200',
                              isActive
                                ? 'bg-[rgba(212,117,75,0.15)] text-[#D4754B]'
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
