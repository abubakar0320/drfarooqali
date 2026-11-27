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

export default function CredentialsClient() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<CredentialGalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return CREDENTIAL_GALLERY;
    return CREDENTIAL_GALLERY.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-slate-50/40 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-12 sm:py-16 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-emerald-300 mb-4">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Credentials</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Verified Credentials &amp; Certificates Gallery
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            Authenticated digital scans of university degrees, HEC equivalence letter, classical Islamic seminary sanads, institutional experience certificates, and specialized training diplomas.
          </p>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-emerald-950">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <p>
            <strong>Privacy Notice:</strong> Personal National Identity (CNIC) documents and certificates containing private identity numbers are intentionally omitted from public display to protect personal data privacy while keeping all academic credentials verifiable.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? CREDENTIAL_GALLERY.length
                : CREDENTIAL_GALLERY.filter((item) => item.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-800 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Responsive 3-Column Credentials Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-400 transition-all overflow-hidden flex flex-col cursor-pointer group"
            >
              {/* Balanced Document Frame */}
              <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 390px"
                  className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-950 border border-amber-300 shadow-sm">
                    {item.category}
                  </span>
                  <span className="p-1.5 rounded-lg bg-black/60 text-white border border-white/25 backdrop-blur-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-amber-800 block mb-1">
                    {item.year}
                  </span>
                  <h2 className="font-serif text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs font-semibold text-emerald-800 mt-1">{item.issuer}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">{item.caption}</p>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800">
                  <span className="inline-flex items-center gap-1">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    Click to Inspect Full Scan
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white mb-3 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-amber-300">
                {lightboxItem.title}
              </h3>
              <p className="text-xs text-slate-300">
                {lightboxItem.issuer} • {lightboxItem.year}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl h-[80vh] rounded-2xl bg-slate-950 border border-white/15 overflow-hidden p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxItem.image}
              alt={lightboxItem.title}
              fill
              sizes="90vw"
              className="object-contain p-2"
            />
          </div>

          <p className="text-xs text-slate-400 mt-2">
            Click anywhere outside the document to close.
          </p>
        </div>
      )}
    </div>
  );
}
