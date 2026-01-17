'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Linkedin,
  Youtube
} from 'lucide-react';
import { LegalModal } from '@/components/shared/legal-modal';

export function Footer() {
  const t = useTranslations('footer');
  const currentYear = new Date().getFullYear();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  const productLinks = [
    { key: 'gnss', href: '/products?category=gnss-rtk' },
    { key: 'totalStations', href: '/products?category=total-stations' },
    { key: 'levels', href: '/products?category=levels' },
    { key: 'drones', href: '/products?category=drones' },
    { key: 'lidar', href: '/products?category=lidar' },
  ];

  const companyLinks = [
    { key: 'about', href: '/about' },
    { key: 'news', href: '/news' },
    { key: 'partners', href: '/contact#partners' },
  ];

  const supportLinks = [
    { key: 'downloads', href: '/downloads' },
    { key: 'faq', href: '/support#faq' },
    { key: 'warranty', href: '/support#warranty' },
    { key: 'service', href: '/support#service' },
  ];

  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.06)] bg-[#0F0F12]">
      {/* Subtle top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(217,31,32,0.3)] to-transparent" />

      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4 group">
              <span className="text-xl font-bold tracking-tight">
                <span className="text-[#d91f20] group-hover:text-[#e54647] transition-colors">SOUTH</span>
                <span className="text-[#A39E9A] ml-1.5 text-sm font-normal">
                  Serbia
                </span>
              </span>
            </Link>
            <p className="text-[#6B6662] text-sm max-w-sm mb-6 leading-relaxed">
              {t('description')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] text-[#A39E9A] hover:text-[#d91f20] hover:border-[rgba(217,31,32,0.3)] hover:bg-[rgba(217,31,32,0.1)] transition-all duration-200"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] text-[#A39E9A] hover:text-[#d91f20] hover:border-[rgba(217,31,32,0.3)] hover:bg-[rgba(217,31,32,0.1)] transition-all duration-200"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] text-[#A39E9A] hover:text-[#d91f20] hover:border-[rgba(217,31,32,0.3)] hover:bg-[rgba(217,31,32,0.1)] transition-all duration-200"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-[#EAE2DE] mb-4">{t('products')}</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6B6662] hover:text-[#d91f20] transition-colors duration-200"
                  >
                    {t(`links.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-[#EAE2DE] mb-4">{t('company')}</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6B6662] hover:text-[#d91f20] transition-colors duration-200"
                  >
                    {t(`links.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-[#EAE2DE] mb-4">{t('support')}</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6B6662] hover:text-[#d91f20] transition-colors duration-200"
                  >
                    {t(`links.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[rgba(255,255,255,0.06)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 text-sm text-[#6B6662]">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[rgba(217,31,32,0.1)] border border-[rgba(217,31,32,0.2)]">
                <MapPin className="h-4 w-4 text-[#d91f20]" />
              </div>
              <span>Beograd, Srbija</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#6B6662]">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[rgba(217,31,32,0.1)] border border-[rgba(217,31,32,0.2)]">
                <Phone className="h-4 w-4 text-[#d91f20]" />
              </div>
              <span>+381 11 123 4567</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#6B6662]">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[rgba(217,31,32,0.1)] border border-[rgba(217,31,32,0.2)]">
                <Mail className="h-4 w-4 text-[#d91f20]" />
              </div>
              <span>info@south.rs</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#4A4744]">
            {t('copyright', { year: currentYear })}
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setLegalModal('privacy')}
              className="text-sm text-[#6B6662] hover:text-[#d91f20] transition-colors duration-200"
            >
              {t('privacy')}
            </button>
            <button
              onClick={() => setLegalModal('cookies')}
              className="text-sm text-[#6B6662] hover:text-[#d91f20] transition-colors duration-200"
            >
              {t('cookies')}
            </button>
            <button
              onClick={() => setLegalModal('terms')}
              className="text-sm text-[#6B6662] hover:text-[#d91f20] transition-colors duration-200"
            >
              {t('terms')}
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modals */}
      {legalModal && (
        <LegalModal
          type={legalModal}
          open={true}
          onOpenChange={(open) => !open && setLegalModal(null)}
        />
      )}
    </footer>
  );
}
