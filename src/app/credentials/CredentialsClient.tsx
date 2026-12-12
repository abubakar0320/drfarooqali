'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  Maximize2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CREDENTIAL_GALLERY,
  type CredentialGalleryItem,
} from '@/data/profileData';

type CategoryFilter =
  | 'All'
  | 'University Degrees & Transcripts'
  | 'Islamic Sanads, Mufti & Boards'
  | 'Official Verifications'
  | 'Experience & Certifications';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'University Degrees & Transcripts',
  'Islamic Sanads, Mufti & Boards',
  'Official Verifications',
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
    activeTab:
      'bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-800 text-white shadow-md',
    inactiveTab:
      'bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-50',
    card: 'bg-white border-2 border-slate-200 hover:border-slate-400',
    badge:
      'bg-gradient-to-r from-slate-800 to-slate-700 text-white border-transparent',
    year: 'text-slate-600',
    titleHover: 'group-hover:text-slate-700',
    issuer: 'text-slate-700',
    action: 'bg-slate-900 text-white',
  },
  'University Degrees & Transcripts': {
    activeTab:
      'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md',
    inactiveTab:
      'bg-indigo-50/80 border-2 border-indigo-200 text-indigo-800 hover:border-indigo-400 hover:bg-indigo-100/80',
    card: 'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 border-2 border-indigo-200 hover:border-indigo-400',
    badge:
      'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-transparent',
    year: 'text-indigo-700',
    titleHover: 'group-hover:text-indigo-800',
    issuer: 'text-indigo-900',
    action: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white',
  },
  'Islamic Sanads, Mufti & Boards': {
    activeTab:
      'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md',
    inactiveTab:
      'bg-emerald-50/80 border-2 border-emerald-200 text-emerald-800 hover:border-emerald-400 hover:bg-emerald-100/80',
    card: 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-2 border-emerald-200 hover:border-emerald-400',
    badge:
      'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent',
    year: 'text-emerald-700',
    titleHover: 'group-hover:text-emerald-800',
    issuer: 'text-emerald-900',
    action: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white',
  },
  'Official Verifications': {
    activeTab:
      'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md',
    inactiveTab:
      'bg-purple-50/80 border-2 border-purple-200 text-purple-800 hover:border-purple-400 hover:bg-purple-100/80',
    card: 'bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/70 border-2 border-purple-200 hover:border-purple-400',
    badge:
      'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-transparent',
    year: 'text-purple-700',
    titleHover: 'group-hover:text-purple-800',
    issuer: 'text-purple-900',
    action: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white',
  },
  'Experience & Certifications': {
    activeTab:
      'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md',
    inactiveTab:
      'bg-amber-50/80 border-2 border-amber-200 text-amber-900 hover:border-amber-400 hover:bg-amber-100/80',
    card: 'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-2 border-amber-200 hover:border-amber-400',
    badge:
      'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-transparent',
    year: 'text-amber-800',
    titleHover: 'group-hover:text-amber-800',
    issuer: 'text-amber-900',
    action: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white',
  },
};

function getDocIndexById(id: string | null): number {
  if (!id) return 0;
  const idx = CREDENTIAL_GALLERY.findIndex((item) => item.id === id);
  return idx >= 0 ? idx : 0;
}

function DocQuerySync({
  onSelectDocId,
}: {
  onSelectDocId: (docId: string) => void;
}) {
  const searchParams = useSearchParams();
  const urlDocId = searchParams.get('doc');

  useEffect(() => {
    if (urlDocId) {
      onSelectDocId(urlDocId);
    }
  }, [urlDocId, onSelectDocId]);

  return null;
}

export default function CredentialsClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [activeDocIndex, setActiveDocIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const viewerRef = useRef<HTMLElement | null>(null);

  const handleSelectDocId = useCallback((docId: string) => {
    setActiveDocIndex(getDocIndexById(docId));
  }, []);

  const activeDoc: CredentialGalleryItem =
    CREDENTIAL_GALLERY[activeDocIndex] ?? CREDENTIAL_GALLERY[0];
  const activeStyle =
    CATEGORY_STYLES[activeDoc.category as CategoryFilter] ??
    CATEGORY_STYLES.All;

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return CREDENTIAL_GALLERY;
    return CREDENTIAL_GALLERY.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const selectDocument = (index: number, scrollToViewer = false) => {
    const safeIdx =
      ((index % CREDENTIAL_GALLERY.length) + CREDENTIAL_GALLERY.length) %
      CREDENTIAL_GALLERY.length;
    setActiveDocIndex(safeIdx);

    if (typeof window !== 'undefined') {
      const nextId = CREDENTIAL_GALLERY[safeIdx].id;
      window.history.replaceState(
        null,
        '',
        `/credentials?doc=${encodeURIComponent(nextId)}`
      );
    }

    if (scrollToViewer && viewerRef.current) {
      viewerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveDocIndex((prev) => (prev + 1) % CREDENTIAL_GALLERY.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveDocIndex(
          (prev) =>
            (prev - 1 + CREDENTIAL_GALLERY.length) % CREDENTIAL_GALLERY.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxOpen]);

  return (
    <div className="bg-gradient-to-b from-amber-50/70 via-sky-50/40 to-indigo-50/60 pb-12 sm:pb-16">
      <Suspense fallback={null}>
        <DocQuerySync onSelectDocId={handleSelectDocId} />
      </Suspense>
      {/* Compact Royal Banner */}
      <section className="bg-gradient-to-br from-amber-950 via-orange-950 to-rose-950 text-white py-6 sm:py-10 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-amber-300 mb-2.5">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-semibold">
              All Verified Documents ({CREDENTIAL_GALLERY.length})
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/45 text-amber-200 text-[11px] sm:text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>
                  Complete Verified Archive • All {CREDENTIAL_GALLERY.length}{' '}
                  Academic, Seminary &amp; Service Documents
                </span>
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Verified Credentials &amp; Official Documents
              </h1>
              <p className="text-xs sm:text-sm text-amber-100/95 mt-1.5 leading-relaxed">
                Every verified university degree, official transcript, HEC
                equivalence letter, Islamic seminary sanad, board result card,
                and institutional service certificate — viewable right at the
                top and in full resolution below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-bold shrink-0">
              <span className="px-3 py-1.5 rounded-xl bg-indigo-400/20 border border-indigo-300/40 text-indigo-100">
                8 Degrees &amp; Transcripts
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-400/20 border border-emerald-300/40 text-emerald-100">
                17 Sanads, Mufti &amp; Boards
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-purple-400/20 border border-purple-300/40 text-purple-100">
                7 Official Verifications
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-100">
                8 Service &amp; Courses
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TOP LIVE DOCUMENT STUDIO VIEWER (OPEN RIGHT AT THE TOP!) */}
      <section
        id="document-viewer"
        ref={viewerRef}
        className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-7 scroll-mt-24"
      >
        <div className="rounded-2xl sm:rounded-3xl bg-white border-2 border-amber-300 shadow-2xl overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-emerald-500 via-indigo-500 to-amber-500" />

          {/* Active Document Header & Controls */}
          <div className="bg-gradient-to-r from-slate-50 via-white to-amber-50/50 border-b border-slate-200 p-3.5 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span
                  className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border shadow-2xs ${activeStyle.badge}`}
                >
                  Document {activeDocIndex + 1} of {CREDENTIAL_GALLERY.length} •{' '}
                  {activeDoc.category}
                </span>
                <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-200">
                  {activeDoc.year}
                </span>
              </div>
              <h2 className="font-serif text-base sm:text-2xl font-bold text-slate-950 leading-snug">
                {activeDoc.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                {activeDoc.issuer} —{' '}
                <span className="font-normal text-slate-600">
                  {activeDoc.caption}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => selectDocument(activeDocIndex - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer transition-colors"
                aria-label="Previous Document"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => selectDocument(activeDocIndex + 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer transition-colors"
                aria-label="Next Document"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-900 hover:from-slate-800 hover:to-indigo-800 text-white text-xs font-bold shadow-sm cursor-pointer transition-all"
              >
                <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Full Screen Zoom</span>
              </button>
              <a
                href={activeDoc.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-bold shadow-sm transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Full Scan</span>
              </a>
            </div>
          </div>

          {/* Active Large Document Display Frame */}
          <div
            onClick={() => setLightboxOpen(true)}
            className="relative w-full h-[54vh] sm:h-[68vh] min-h-[360px] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 cursor-zoom-in overflow-hidden"
            title="Click to open Full Screen Zoom"
          >
            <Image
              key={activeDoc.image}
              src={activeDoc.image}
              alt={activeDoc.title}
              fill
              priority
              sizes="(max-width: 1024px) 96vw, 1200px"
              className="object-contain p-2.5 sm:p-5"
            />
          </div>

          {/* 22-Document Quick Thumbnail Selector Strip */}
          <div className="bg-slate-950 border-t border-white/10 p-2.5 sm:p-3.5">
            <div className="flex items-center justify-between text-[11px] text-amber-300 font-semibold mb-2 px-1">
              <span>
                Quick Flip Strip — Click any of the {CREDENTIAL_GALLERY.length}{' '}
                documents to inspect above:
              </span>
              <span className="text-slate-400 hidden sm:inline">
                Click scan to enlarge full-screen
              </span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5">
              {CREDENTIAL_GALLERY.map((doc, idx) => {
                const isSelected = idx === activeDocIndex;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => selectDocument(idx)}
                    className={`group shrink-0 w-24 sm:w-28 rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-amber-400 ring-2 ring-amber-400/40 bg-slate-800 scale-[1.02]'
                        : 'border-white/15 hover:border-white/40 bg-slate-900 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="relative w-full aspect-[4/3] bg-slate-950 overflow-hidden">
                      <Image
                        src={doc.image}
                        alt={doc.title}
                        fill
                        loading="lazy"
                        sizes="112px"
                        className="object-contain p-0.5"
                      />
                      <span
                        className={`absolute top-1 left-1 text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-black/70 text-white'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                    </div>
                    <div className="p-1.5">
                      <span
                        className={`block text-[9px] sm:text-[10px] font-bold truncate ${
                          isSelected ? 'text-amber-300' : 'text-slate-200'
                        }`}
                      >
                        {doc.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-6">
        <div className="rounded-2xl bg-gradient-to-r from-sky-100 via-cyan-100/80 to-blue-100 border-2 border-sky-300 p-3 sm:px-4 sm:py-3.5 flex items-start gap-2.5 text-[11px] sm:text-sm text-sky-950 leading-relaxed shadow-sm">
          <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-sky-700 shrink-0 mt-0.5" />
          <p>
            <strong>Privacy Protection:</strong> Personal identity &amp; family
            documents (CNIC, Domiciles, Nikah Nama) are kept strictly private
            inside Dr. Farooq Ali&apos;s protected vault, and CNIC numbers
            printed on certificates are masked. All{' '}
            <strong>{CREDENTIAL_GALLERY.length}</strong> verified academic
            degrees, transcripts, Mufti &amp; Islamic sanads, official
            verifications, and service certificates are displayed openly below.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-7">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? CREDENTIAL_GALLERY.length
                : CREDENTIAL_GALLERY.filter(
                    (item) => item.category === category
                  ).length;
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

      {/* ALL 22 DOCUMENTS RESPONSIVE GRID */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
          {filteredItems.map((item, idx) => {
            const globalIndex = CREDENTIAL_GALLERY.findIndex(
              (doc) => doc.id === item.id
            );
            const catStyle =
              CATEGORY_STYLES[item.category as CategoryFilter] ??
              CATEGORY_STYLES.All;
            const isSelected = globalIndex === activeDocIndex;

            return (
              <article
                key={item.id}
                onClick={() => {
                  selectDocument(globalIndex, false);
                  setLightboxOpen(true);
                }}
                className={`rounded-2xl sm:rounded-3xl shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col cursor-pointer group min-w-0 ${
                  catStyle.card
                } ${isSelected ? 'ring-2 ring-amber-400' : ''}`}
              >
                {/* Balanced Document Frame */}
                <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading={idx < 6 ? 'eager' : 'lazy'}
                    sizes="(max-width: 1024px) 46vw, 390px"
                    className="object-contain p-1.5 sm:p-3 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1.5 pointer-events-none">
                    <span
                      className={`text-[9px] sm:text-[11px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg border shadow-md truncate max-w-[78%] ${catStyle.badge}`}
                    >
                      #{globalIndex + 1} • {item.category}
                    </span>
                    <span className="p-1 sm:p-1.5 rounded-md sm:rounded-lg bg-black/65 text-white border border-white/30 backdrop-blur-xs shrink-0">
                      <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Card Meta */}
                <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span
                      className={`text-[10px] sm:text-xs font-bold block mb-0.5 ${catStyle.year}`}
                    >
                      {item.year}
                    </span>
                    <h2
                      className={`font-serif text-xs sm:text-lg font-bold text-slate-900 transition-colors leading-snug ${catStyle.titleHover}`}
                    >
                      {item.title}
                    </h2>
                    <p
                      className={`text-[10px] sm:text-xs font-semibold mt-1 leading-snug ${catStyle.issuer}`}
                    >
                      {item.issuer}
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-700 leading-relaxed mt-1.5 line-clamp-2 sm:line-clamp-none">
                      {item.caption}
                    </p>
                  </div>

                  <div className="pt-2.5 mt-2.5 sm:mt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-bold shadow-xs ${catStyle.action}`}
                    >
                      <FileCheck2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span>Full Zoom</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectDocument(globalIndex, true);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-slate-800 text-[10px] sm:text-xs font-bold cursor-pointer transition-colors"
                    >
                      <ArrowUp className="w-3 h-3 shrink-0" />
                      <span>Open Above</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Full-Screen Zoom Lightbox Modal with Prev/Next Navigation */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Full screen document view: ${activeDoc.title}`}
        >
          <div
            className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-2 text-white mb-3 px-1 sm:px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1 pr-2">
              <span className="text-[10px] sm:text-xs font-bold text-cyan-300 block">
                Document {activeDocIndex + 1} of {CREDENTIAL_GALLERY.length} •{' '}
                {activeDoc.category}
              </span>
              <h3 className="font-serif text-sm sm:text-lg font-bold text-amber-300 truncate">
                {activeDoc.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                {activeDoc.issuer} • {activeDoc.year}
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => selectDocument(activeDocIndex - 1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer transition-colors"
                aria-label="Previous Document"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                type="button"
                onClick={() => selectDocument(activeDocIndex + 1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer transition-colors"
                aria-label="Next Document"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href={activeDoc.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Full Size</span>
              </a>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-full bg-rose-500/85 hover:bg-rose-500 text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="relative w-full max-w-6xl h-[76vh] sm:h-[82vh] rounded-2xl bg-slate-950 border border-white/15 overflow-hidden p-1.5 sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={`lightbox-${activeDoc.image}`}
              src={activeDoc.image}
              alt={activeDoc.title}
              fill
              sizes="96vw"
              className="object-contain p-1.5 sm:p-3"
            />
          </div>

          <p className="text-[11px] sm:text-xs text-slate-400 mt-2">
            Use Left/Right arrow keys or Prev/Next to browse all{' '}
            {CREDENTIAL_GALLERY.length} verified documents • Press Esc or tap
            outside to close.
          </p>
        </div>
      )}
    </div>
  );
}
