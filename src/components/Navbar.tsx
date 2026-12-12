'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, Lock, Menu, X, Phone, Mail } from 'lucide-react';
import { PROFESSOR_PROFILE } from '@/data/profileData';

const NAV_LINKS = [
  {
    label: 'Home',
    href: '/',
    activeClass: 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-sm',
  },
  {
    label: 'About',
    href: '/about',
    activeClass: 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-sm',
  },
  {
    label: 'Education',
    href: '/education',
    activeClass: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-sm',
  },
  {
    label: 'Experience',
    href: '/experience',
    activeClass: 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm',
  },
  {
    label: 'Research',
    href: '/research',
    activeClass: 'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-sm',
  },
  {
    label: 'Articles',
    href: '/articles',
    activeClass: 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-sm',
  },
  {
    label: 'Credentials',
    href: '/credentials',
    activeClass: 'bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 shadow-sm',
  },
  {
    label: 'Contact',
    href: '/contact',
    activeClass: 'bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 shadow-sm',
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md print:hidden">
      {/* Vibrant Multi-Color Jewel Ribbon */}
      <div
        className="h-1.5 w-full"
        style={{
          backgroundImage:
            'linear-gradient(to right, #10b981, #0ea5e9, #8b5cf6, #f59e0b, #f43f5e)',
        }}
      />

      {/* Top Academic Identity Bar */}
      <div className="bg-gradient-to-r from-emerald-50/80 via-white to-sky-50/80 border-b border-slate-200/80 py-2 sm:py-2.5">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2.5 sm:gap-4">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 flex items-center justify-center text-amber-200 shadow-md border border-emerald-400/40 shrink-0 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <span className="block font-serif text-base sm:text-xl font-bold text-slate-950 tracking-tight truncate group-hover:text-teal-700 transition-colors">
                Dr. Farooq Ali
              </span>
              <span className="block text-[10px] sm:text-xs font-medium text-slate-600 truncate">
                Ph.D. Islamic Studies (GCUF) • Assistant Professor &amp; Principal
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2.5 text-xs font-semibold shrink-0">
            <a
              href={PROFESSOR_PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100/80 text-emerald-900 border border-emerald-200 hover:bg-emerald-200/80 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>{PROFESSOR_PROFILE.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${PROFESSOR_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-100/80 text-indigo-900 border border-indigo-200 hover:bg-indigo-200/80 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-700" />
              <span>{PROFESSOR_PROFILE.email}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-xs font-semibold hover:from-indigo-800 hover:to-teal-800 transition-colors cursor-pointer shrink-0 shadow-sm"
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X className="w-4 h-4 text-amber-300" /> : <Menu className="w-4 h-4 text-amber-300" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Main Rich Gradient Navbar */}
      <nav className="bg-gradient-to-r from-emerald-900 via-teal-800 to-indigo-900 text-white border-t border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="hidden lg:flex items-center justify-between h-12">
            <div className="flex items-center gap-0.5 xl:gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-2.5 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all relative ${
                      isActive
                        ? item.activeClass
                        : 'text-white/90 hover:text-white hover:bg-white/15'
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
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold border border-violet-300/40 shadow-sm transition-all"
              >
                All 40 Documents
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/75 hover:bg-slate-900 text-amber-300 text-xs font-bold border border-amber-300/40 shadow-sm transition-all"
                title="Dr. Farooq Ali Private Document Vault"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Dr. Vault</span>
              </Link>
              <Link
                href="/contact"
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-bold shadow-sm transition-all"
              >
                Academic Inquiry
              </Link>
            </div>
          </div>

          {/* Mobile Drawer — Vivid Multi-Color Navigation + Quick Actions */}
          {mobileOpen && (
            <div className="lg:hidden py-3 border-t border-white/15 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold text-center transition-all ${
                        isActive
                          ? item.activeClass
                          : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/articles"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs font-bold text-center bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-sm"
                >
                  Read Articles (5 PDFs)
                </Link>
                <Link
                  href="/credentials"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs font-bold text-center bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-sm"
                >
                  All 40 Documents
                </Link>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-center bg-slate-950/85 border border-amber-300/45 text-amber-300 shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Dr. Farooq Ali Private Vault</span>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/15">
                <a
                  href={PROFESSOR_PROFILE.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/25 border border-emerald-300/30 text-white text-[11px] font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`mailto:${PROFESSOR_PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sky-500/25 border border-sky-300/30 text-white text-[11px] font-semibold"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
