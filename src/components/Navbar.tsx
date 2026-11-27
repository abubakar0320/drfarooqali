'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Menu, X, Phone, Mail } from 'lucide-react';
import { PROFESSOR_PROFILE } from '@/data/profileData';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Education', href: '/education' },
  { label: 'Experience', href: '/experience' },
  { label: 'Research', href: '/research' },
  { label: 'Credentials', href: '/credentials' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm print:hidden">
      {/* Top Academic Identity Bar */}
      <div className="bg-white border-b border-slate-100 py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group min-w-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-900 flex items-center justify-center text-amber-300 shadow-sm border border-emerald-700/40 shrink-0 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <span className="block font-serif text-lg sm:text-xl font-bold text-emerald-950 tracking-tight truncate group-hover:text-emerald-700 transition-colors">
                Dr. Farooq Ali
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-slate-500 truncate">
                Ph.D. Islamic Studies (GCUF) • Assistant Professor &amp; Principal
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-600 shrink-0">
            <a
              href={PROFESSOR_PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-emerald-800 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>{PROFESSOR_PROFILE.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${PROFESSOR_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-800 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-600" />
              <span>{PROFESSOR_PROFILE.email}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-900 text-white text-xs font-semibold hover:bg-emerald-950 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X className="w-4 h-4 text-amber-300" /> : <Menu className="w-4 h-4 text-amber-300" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Main Emerald Navbar */}
      <nav className="bg-emerald-800 text-white border-t border-emerald-700/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden lg:flex items-center justify-between h-12">
            <div className="flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all relative ${
                      isActive
                        ? 'bg-emerald-950/80 text-amber-300 shadow-xs'
                        : 'text-emerald-50 hover:text-amber-200 hover:bg-emerald-700/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/credentials"
                className="px-3.5 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-950 text-emerald-100 text-xs font-semibold border border-emerald-600/50 transition-colors"
              >
                Verified Degrees
              </Link>
              <Link
                href="/contact"
                className="px-4 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-sm transition-colors"
              >
                Academic Inquiry
              </Link>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="lg:hidden py-3 border-t border-emerald-700/60 space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-emerald-950 text-amber-300'
                        : 'text-emerald-50 hover:bg-emerald-700/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
