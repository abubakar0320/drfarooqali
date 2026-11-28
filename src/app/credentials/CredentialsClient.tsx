'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronRight,
  FileCheck2,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CREDENTIAL_GALLERY, type CredentialGalleryItem } from '@/data/profileData';

type CategoryFilter =
  | 'All'
  | 'University Degrees'
  | 'Islamic Sanads'
  | 'Experience & Certifications';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'University Degrees',
  'Islamic Sanads',
  'Experience & Certifications',
];

const CATEGORY_STYLES: Record<
  CategoryFilter,
  {
    activeTab: string;
    inactiveTab: string;
    card: string;
    badge: string;
    year: string;
    titleHover: string;
    issuer: string;
    action: string;
  }
> = {
  All: {
    activeTab: 'bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-800 text-white shadow-md',
    inactiveTab: 'bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-50',
    card: 'bg-white border-2 border-slate-200 hover:border-slate-400',
    badge: 'bg-gradient-to-r from-slate-800 to-slate-700 text-white border-transparent',
    year: 'text-slate-600',
    titleHover: 'group-hover:text-slate-700',
    issuer: 'text-slate-700',
    action: 'bg-slate-900 text-white',
  },
  'University Degrees': {
    activeTab: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md',
    inactiveTab: 'bg-indigo-50/80 border-2 border-indigo-200 text-indigo-800 hover:border-indigo-400 hover:bg-indigo-100/80',
    card: 'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 border-2 border-indigo-200 hover:border-indigo-400',
    badge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-transparent',
    year: 'text-indigo-700',
    titleHover: 'group-hover:text-indigo-800',
    issuer: 'text-indigo-900',
    action: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white',
  },
  'Islamic Sanads': {
    activeTab: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md',
    inactiveTab: 'bg-emerald-50/80 border-2 border-emerald-200 text-emerald-800 hover:border-emerald-400 hover:bg-emerald-100/80',
    card: 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-2 border-emerald-200 hover:border-emerald-400',
    badge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent',
    year: 'text-emerald-700',
    titleHover: 'group-hover:text-emerald-800',
    issuer: 'text-emerald-900',
    action: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white',
  },
  'Experience & Certifications': {
    activeTab: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md',
    inactiveTab: 'bg-amber-50/80 border-2 border-amber-200 text-amber-900 hover:border-amber-400 hover:bg-amber-100/80',
    card: 'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-2 border-amber-200 hover:border-amber-400',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-transparent',
    year: 'text-amber-800',
    titleHover: 'group-hover:text-amber-800',
    issuer: 'text-amber-900',
    action: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white',
  },
};

export default function CredentialsClient() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<CredentialGalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return CREDENTIAL_GALLERY;
    return CREDENTIAL_GALLERY.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-gradient-to-b from-amber-50/70 via-sky-50/40 to-indigo-50/60 pb-12 sm:pb-16">
      {/* Banner — Deep Warm Bronze, Orange & Rose */}
      <section className="bg-gradient-to-br from-amber-950 via-orange-950 to-rose-950 text-white py-8 sm:py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-300 mb-3">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-semibold">Credentials</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Verified Credentials &amp; Certificates Gallery
          </h1>
          <p className="text-xs sm:text-base text-amber-100/95 max-w-3xl leading-relaxed">
            Authenticated digital scans of university degrees, HEC equivalence letter, classical Islamic seminary sanads, institutional experience certificates, and specialized training diplomas.
          </p>
        </div>
      </section>

      {/* Privacy Notice — Vibrant Sky & Cyan */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-8">
        <div className="rounded-2xl bg-gradient-to-r from-sky-100 via-cyan-100/80 to-blue-100 border-2 border-sky-300 p-3 sm:px-4 sm:py-3.5 flex items-start gap-2.5 text-[11px] sm:text-sm text-sky-950 leading-relaxed shadow-sm">
          <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-sky-700 shrink-0 mt-0.5" />
          <p>
            <strong>Privacy Notice:</strong> Personal National Identity (CNIC) documents and certificates containing private identity numbers are intentionally omitted from public display to protect personal data privacy while keeping all academic credentials verifiable.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs — Vivid Gradient Tabs */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-6">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? CREDENTIAL_GALLERY.length
                : CREDENTIAL_GALLERY.filter((item) => item.category === category).length;
            const active = selectedCategory === category;
            const style = CATEGORY_STYLES[category];
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-2.5 py-2 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  active ? style.activeTab : style.inactiveTab
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Responsive 2-Column Mobile / 3-Column Desktop Credentials Grid */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
          {filteredItems.map((item, idx) => {
            const catStyle =
              CATEGORY_STYLES[item.category as CategoryFilter] ?? CATEGORY_STYLES.All;
            return (
              <article
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`rounded-2xl sm:rounded-3xl shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col cursor-pointer group min-w-0 ${catStyle.card}`}
              >
                {/* Balanced Document Frame */}
                <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    sizes="(max-width: 1024px) 46vw, 390px"
                    className="object-contain p-1.5 sm:p-3 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1.5 pointer-events-none">
                    <span
                      className={`text-[9px] sm:text-[11px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg border shadow-md truncate max-w-[75%] ${catStyle.badge}`}
                    >
                      {item.category}
                    </span>
                    <span className="p-1 sm:p-1.5 rounded-md sm:rounded-lg bg-black/65 text-white border border-white/30 backdrop-blur-xs shrink-0">
                      <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Card Meta */}
                <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className={`text-[10px] sm:text-xs font-bold block mb-0.5 ${catStyle.year}`}>
                      {item.year}
                    </span>
                    <h2
                      className={`font-serif text-xs sm:text-lg font-bold text-slate-900 transition-colors leading-snug ${catStyle.titleHover}`}
                    >
                      {item.title}
                    </h2>
                    <p className={`text-[10px] sm:text-xs font-semibold mt-1 leading-snug ${catStyle.issuer}`}>
                      {item.issuer}
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-700 leading-relaxed mt-1.5 line-clamp-2 sm:line-clamp-none">
                      {item.caption}
                    </p>
                  </div>

                  <div className="pt-2.5 mt-2.5 sm:mt-4 border-t border-slate-200/70 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-bold shadow-xs ${catStyle.action}`}
                    >
                      <FileCheck2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span>Inspect Scan</span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white mb-3 px-1 sm:px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 pr-2">
              <h3 className="font-serif text-sm sm:text-lg font-bold text-amber-300 truncate">
                {lightboxItem.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                {lightboxItem.issuer} • {lightboxItem.year}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl h-[75vh] sm:h-[80vh] rounded-2xl bg-slate-950 border border-white/15 overflow-hidden p-1.5 sm:p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxItem.image}
              alt={lightboxItem.title}
              fill
              sizes="95vw"
              className="object-contain p-1.5 sm:p-2"
            />
          </div>

          <p className="text-[11px] sm:text-xs text-slate-400 mt-2">
            Tap anywhere outside the document to close.
          </p>
        </div>
      )}
    </div>
  );
}
