'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowUp,
  BookOpen,
  BookOpenCheck,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Maximize2,
  Minimize2,
  Quote,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  PROFESSOR_PROFILE,
  PUBLISHED_ARTICLES,
  type PublishedArticle,
} from '@/data/profileData';

type JournalFilter = 'All' | 'CJSSR' | 'JIBAS' | 'Noor-e-Islam';

const ARTICLE_THEMES = [
  {
    topBar: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500',
    activeTab:
      'bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white border-emerald-300 shadow-lg ring-2 ring-emerald-400/50',
    inactiveTab:
      'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 text-slate-800 border-emerald-200 hover:border-emerald-400 hover:shadow-md',
    card: 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-2 border-emerald-200 hover:border-emerald-400',
    badge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white',
    pill: 'bg-emerald-100/90 text-emerald-900 border-emerald-200',
    accentText: 'text-emerald-800',
    button:
      'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white',
  },
  {
    topBar: 'bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-500',
    activeTab:
      'bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-700 text-white border-indigo-300 shadow-lg ring-2 ring-indigo-400/50',
    inactiveTab:
      'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 text-slate-800 border-indigo-200 hover:border-indigo-400 hover:shadow-md',
    card: 'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 border-2 border-indigo-200 hover:border-indigo-400',
    badge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white',
    pill: 'bg-indigo-100/90 text-indigo-900 border-indigo-200',
    accentText: 'text-indigo-800',
    button:
      'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white',
  },
  {
    topBar: 'bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500',
    activeTab:
      'bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 text-white border-amber-300 shadow-lg ring-2 ring-amber-400/50',
    inactiveTab:
      'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 text-slate-800 border-amber-200 hover:border-amber-400 hover:shadow-md',
    card: 'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-2 border-amber-200 hover:border-amber-400',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white',
    pill: 'bg-amber-100/90 text-amber-950 border-amber-200',
    accentText: 'text-amber-900',
    button:
      'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white',
  },
  {
    topBar: 'bg-gradient-to-r from-rose-500 via-fuchsia-500 to-purple-500',
    activeTab:
      'bg-gradient-to-br from-rose-600 via-fuchsia-600 to-purple-700 text-white border-rose-300 shadow-lg ring-2 ring-rose-400/50',
    inactiveTab:
      'bg-gradient-to-br from-rose-50/90 via-white to-fuchsia-50/70 text-slate-800 border-rose-200 hover:border-rose-400 hover:shadow-md',
    card: 'bg-gradient-to-br from-rose-50/90 via-white to-fuchsia-50/70 border-2 border-rose-200 hover:border-rose-400',
    badge: 'bg-gradient-to-r from-rose-600 to-fuchsia-600 text-white',
    pill: 'bg-rose-100/90 text-rose-900 border-rose-200',
    accentText: 'text-rose-800',
    button:
      'bg-gradient-to-r from-rose-600 to-fuchsia-600 hover:from-rose-500 hover:to-fuchsia-500 text-white',
  },
  {
    topBar: 'bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500',
    activeTab:
      'bg-gradient-to-br from-sky-600 via-cyan-600 to-teal-700 text-white border-sky-300 shadow-lg ring-2 ring-sky-400/50',
    inactiveTab:
      'bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 text-slate-800 border-sky-200 hover:border-sky-400 hover:shadow-md',
    card: 'bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border-2 border-sky-200 hover:border-sky-400',
    badge: 'bg-gradient-to-r from-sky-600 to-cyan-600 text-white',
    pill: 'bg-sky-100/90 text-sky-900 border-sky-200',
    accentText: 'text-sky-800',
    button:
      'bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white',
  },
];

function getArticleIndexBySlug(slug: string | null): number {
  if (!slug) return 0;
  const idx = PUBLISHED_ARTICLES.findIndex((item) => item.slug === slug);
  return idx >= 0 ? idx : 0;
}

function ArticleQuerySync({
  onSelectSlug,
}: {
  onSelectSlug: (slug: string) => void;
}) {
  const searchParams = useSearchParams();
  const urlSlug = searchParams.get('article');

  useEffect(() => {
    if (urlSlug) {
      onSelectSlug(urlSlug);
    }
  }, [urlSlug, onSelectSlug]);

  return null;
}

export default function ArticlesClient() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [loadedPdfPath, setLoadedPdfPath] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [expandedHeight, setExpandedHeight] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [journalFilter, setJournalFilter] = useState<JournalFilter>('All');

  const readerRef = useRef<HTMLElement | null>(null);

  const handleSelectSlug = useCallback((slug: string) => {
    setActiveIndex(getArticleIndexBySlug(slug));
  }, []);

  const activeArticle: PublishedArticle =
    PUBLISHED_ARTICLES[activeIndex] ?? PUBLISHED_ARTICLES[0];
  const activeTheme = ARTICLE_THEMES[activeIndex % ARTICLE_THEMES.length];
  const isPdfLoading = loadedPdfPath !== activeArticle.pdfPath;

  const filteredArticles = useMemo(() => {
    if (journalFilter === 'All') return PUBLISHED_ARTICLES;
    return PUBLISHED_ARTICLES.filter(
      (article) => article.journalShort === journalFilter
    );
  }, [journalFilter]);

  useEffect(() => {
    if (!isFullscreen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  const selectArticle = (index: number, scrollToTop = false) => {
    const safeIdx =
      ((index % PUBLISHED_ARTICLES.length) + PUBLISHED_ARTICLES.length) %
      PUBLISHED_ARTICLES.length;
    setActiveIndex(safeIdx);
    const nextSlug = PUBLISHED_ARTICLES[safeIdx].slug;

    if (typeof window !== 'undefined') {
      const nextUrl = `/articles?article=${encodeURIComponent(nextSlug)}`;
      window.history.replaceState(null, '', nextUrl);
    }

    if (scrollToTop && readerRef.current) {
      readerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyCitation = async (article: PublishedArticle) => {
    try {
      await navigator.clipboard.writeText(article.citationApa);
      setCopiedId(article.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === article.id ? null : prev));
      }, 2400);
    } catch {
      setCopiedId(null);
    }
  };

  const pdfViewerSrc = `${activeArticle.pdfPath}#toolbar=1&navpanes=0&view=FitH`;

  return (
    <div className="bg-gradient-to-b from-emerald-50/70 via-white to-indigo-50/60 pb-12 sm:pb-16">
      <Suspense fallback={null}>
        <ArticleQuerySync onSelectSlug={handleSelectSlug} />
      </Suspense>
      {/* Compact Royal Hero Banner so PDF Reader opens right at the top */}
      <section className="bg-gradient-to-br from-emerald-950 via-teal-900 to-indigo-950 text-white py-6 sm:py-9 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 text-xs text-teal-200">
              <Link href="/" className="hover:text-amber-300 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-amber-300 font-semibold">
                Published Articles
              </span>
            </div>

            <a
              href={PROFESSOR_PROFILE.orcidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-emerald-300/40 text-[11px] sm:text-xs font-semibold text-emerald-200 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>ORCID: {PROFESSOR_PROFILE.orcidId}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400/25 to-emerald-400/20 border border-amber-300/45 text-amber-200 text-[11px] sm:text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>
                  {PUBLISHED_ARTICLES.length} Published Research Articles • Read Full PDF Online Below
                </span>
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
                Published Research Articles &amp; Live PDF Reader
              </h1>
              <p className="text-xs sm:text-sm text-teal-100/95 mt-1.5 leading-relaxed">
                Select any research paper below to read the complete original
                publication directly on this page — published in{' '}
                <strong className="text-amber-200">CJSSR (2025)</strong>,{' '}
                <strong className="text-amber-200">
                  HEC Y-Category JIBAS (2022)
                </strong>
                , and{' '}
                <strong className="text-amber-200">Mahana Noor-e-Islam</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-semibold shrink-0">
              <span className="px-3 py-1.5 rounded-xl bg-emerald-400/15 border border-emerald-300/35 text-emerald-200">
                2 Papers • CJSSR 2025
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-amber-400/15 border border-amber-300/35 text-amber-200">
                2 Papers • JIBAS 2022 (HEC Y)
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-sky-400/15 border border-sky-300/35 text-sky-200">
                1 Article • Noor-e-Islam
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TOP INTERACTIVE PDF READING STUDIO */}
      <section
        id="pdf-reader"
        ref={readerRef}
        className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-7 scroll-mt-24"
      >
        {/* 5-Article Quick Switcher Bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-4">
          {PUBLISHED_ARTICLES.map((article, idx) => {
            const theme = ARTICLE_THEMES[idx % ARTICLE_THEMES.length];
            const isActive = idx === activeIndex;
            return (
              <button
                key={article.id}
                type="button"
                onClick={() => selectArticle(idx)}
                className={`text-left rounded-2xl border-2 p-2.5 sm:p-3.5 transition-all cursor-pointer flex flex-col justify-between min-w-0 ${
                  isActive ? theme.activeTab : theme.inactiveTab
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-900/10 text-slate-700'
                      }`}
                    >
                      <span>#{idx + 1}</span>
                      <span>•</span>
                      <span>
                        {article.journalShort} {article.year}
                      </span>
                    </span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-pulse" />
                        Open
                      </span>
                    )}
                  </div>

                  <p
                    className={`font-serif text-xs sm:text-sm font-bold leading-snug line-clamp-2 ${
                      isActive ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {article.shortLabel}
                  </p>
                  <p
                    dir="rtl"
                    lang="ur"
                    className={`text-[11px] sm:text-xs mt-1 leading-relaxed line-clamp-1 font-medium ${
                      isActive ? 'text-white/90' : 'text-slate-600'
                    }`}
                  >
                    {article.urduTitle}
                  </p>
                </div>

                <div
                  className={`flex items-center justify-between gap-1 mt-2 pt-1.5 border-t text-[10px] font-semibold ${
                    isActive
                      ? 'border-white/20 text-amber-200'
                      : 'border-slate-200 text-slate-500'
                  }`}
                >
                  <span>{article.publishedDate}</span>
                  <span>{article.pageCount} pp.</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Embedded PDF Reader Card */}
        <div className="rounded-2xl sm:rounded-3xl bg-white border-2 border-teal-300/90 shadow-2xl overflow-hidden">
          <div className={`h-2 w-full ${activeTheme.topBar}`} />

          {/* Active Paper Metadata & Control Bar */}
          <div className="bg-gradient-to-r from-slate-50 via-white to-teal-50/50 border-b border-slate-200 p-3.5 sm:p-5 space-y-3">
            {/* Top row: Journal Badges + Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-2xs ${activeTheme.badge}`}
                >
                  <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Article {activeIndex + 1} of {PUBLISHED_ARTICLES.length} •{' '}
                    {activeArticle.journalShort}
                  </span>
                </span>
                <span className="text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                  {activeArticle.volumeIssue}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-200">
                  {activeArticle.publishedDate} • {activeArticle.pages}
                </span>
                <span className="hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-200">
                  {activeArticle.recognition}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => selectArticle(activeIndex - 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
                  aria-label="Previous Article"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectArticle(activeIndex + 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
                  aria-label="Next Article"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Titles (Urdu RTL + English Serif) */}
            <div className="space-y-1.5">
              <p
                dir="rtl"
                lang="ur"
                className="text-base sm:text-xl font-bold text-emerald-950 leading-loose text-right bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-3.5 py-2"
              >
                {activeArticle.urduTitle}
              </p>
              <h2 className="font-serif text-base sm:text-2xl font-bold text-slate-950 leading-snug">
                {activeArticle.title}
              </h2>
            </div>

            {/* Authors + Action Controls */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="inline-flex items-center gap-1 font-bold text-slate-600 mr-0.5">
                  <Users className="w-3.5 h-3.5 text-teal-700" />
                  Authors:
                </span>
                {activeArticle.authors.map((author) => (
                  <span
                    key={author.name}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                      author.isPrimaryProfile
                        ? 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-950 border-emerald-300 shadow-2xs'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                    title={author.affiliation}
                  >
                    {author.name}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-bold cursor-pointer transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-teal-700" />
                  <span>{showDetails ? 'Hide Abstract' : 'Abstract & Info'}</span>
                  {showDetails ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyCitation(activeArticle)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 text-xs font-bold cursor-pointer transition-colors"
                >
                  {copiedId === activeArticle.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Citation Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Copy APA</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setExpandedHeight((prev) => !prev)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold cursor-pointer transition-colors"
                >
                  {expandedHeight ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5 text-amber-700" />
                      <span>Standard Height</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5 text-amber-700" />
                      <span>Tall Reader</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-900 hover:from-slate-800 hover:to-indigo-800 text-white text-xs font-bold shadow-sm cursor-pointer transition-all"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                  <span>Full Screen</span>
                </button>

                <a
                  href={activeArticle.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-300 text-xs font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>New Tab</span>
                </a>

                <a
                  href={activeArticle.pdfPath}
                  download={activeArticle.downloadFileName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-bold shadow-sm transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download ({activeArticle.fileSizeLabel})</span>
                </a>
              </div>
            </div>

            {/* Collapsible Abstract, Keywords & Citation Drawer */}
            {showDetails && (
              <div className="mt-2 rounded-2xl bg-gradient-to-br from-slate-50 via-teal-50/40 to-indigo-50/40 border border-teal-200 p-3.5 sm:p-5 space-y-3.5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8 space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                      English Abstract
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeArticle.abstract}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeArticle.keywords.map((kw) => (
                        <span
                          key={kw}
                          className={`text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full border ${activeTheme.pill}`}
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-2.5 bg-white/90 rounded-xl border border-slate-200 p-3.5 text-xs">
                    <div>
                      <span className="font-bold text-slate-900 block">
                        Publication Details
                      </span>
                      <p className="text-slate-600 mt-0.5 leading-snug">
                        {activeArticle.journal}
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        {activeArticle.volumeIssue} • {activeArticle.pages}
                      </p>
                      {activeArticle.issn && (
                        <p className="text-teal-800 font-semibold mt-0.5">
                          {activeArticle.issn}
                        </p>
                      )}
                      <p className="text-slate-500 mt-0.5">
                        Language: {activeArticle.language}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <span className="font-bold text-slate-900 inline-flex items-center gap-1 mb-1">
                        <Quote className="w-3.5 h-3.5 text-amber-600" />
                        APA Citation
                      </span>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {activeArticle.citationApa}
                      </p>
                    </div>

                    {activeArticle.externalUrl && (
                      <a
                        href={activeArticle.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-900 pt-1"
                      >
                        <span>Original Journal Record</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* LIVE INLINE PDF VIEWPORT — Opens immediately on top of page */}
          <div
            className={`relative w-full bg-slate-900 transition-all duration-300 ${
              expandedHeight
                ? 'h-[86vh] sm:h-[92vh] min-h-[620px]'
                : 'h-[72vh] sm:h-[82vh] min-h-[540px]'
            }`}
          >
            {isPdfLoading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/90 text-white gap-3 pointer-events-none px-4 text-center">
                <div className="w-11 h-11 rounded-full border-4 border-amber-400/30 border-t-amber-400 animate-spin" />
                <div>
                  <p className="font-serif text-base font-bold text-amber-300">
                    Opening Full Research Article PDF...
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    {activeArticle.shortLabel} ({activeArticle.pageCount} pages •{' '}
                    {activeArticle.fileSizeLabel})
                  </p>
                </div>
              </div>
            )}

            <iframe
              key={activeArticle.pdfPath}
              src={pdfViewerSrc}
              title={`PDF Reader: ${activeArticle.title}`}
              className="w-full h-full border-0 bg-white"
              onLoad={() => setLoadedPdfPath(activeArticle.pdfPath)}
            />
          </div>

          {/* Bottom Reader Bar + Mobile Native PDF Fallback */}
          <div className="bg-gradient-to-r from-slate-950 via-teal-950 to-indigo-950 text-slate-200 px-3.5 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="truncate">
                <strong className="text-white">Reading Inline:</strong>{' '}
                {activeArticle.journalShort} • {activeArticle.publishedDate} •{' '}
                {activeArticle.pageCount} Pages
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-[11px] text-teal-200/90 hidden md:inline">
                Use built-in PDF zoom &amp; scroll controls above, or open full
                screen:
              </span>
              <a
                href={activeArticle.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-300/40 text-emerald-100 font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Native Mobile PDF</span>
              </a>
              <a
                href={activeArticle.pdfPath}
                download={activeArticle.downloadFileName}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE PUBLISHED RESEARCH ARTICLES DIRECTORY */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-teal-600 to-indigo-600 px-3.5 py-1 rounded-full shadow-sm mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Scholarly Publication Archive</span>
            </span>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-slate-900">
              All Published Research Papers ({PUBLISHED_ARTICLES.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Click <strong>Read PDF Above</strong> on any paper to open its
              complete document directly in the top reader.
            </p>
          </div>

          {/* Journal Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'All', label: `All Papers (${PUBLISHED_ARTICLES.length})` },
                {
                  key: 'CJSSR',
                  label: `CJSSR 2025 (${
                    PUBLISHED_ARTICLES.filter((a) => a.journalShort === 'CJSSR')
                      .length
                  })`,
                },
                {
                  key: 'JIBAS',
                  label: `JIBAS 2022 • HEC Y (${
                    PUBLISHED_ARTICLES.filter((a) => a.journalShort === 'JIBAS')
                      .length
                  })`,
                },
                {
                  key: 'Noor-e-Islam',
                  label: `Noor-e-Islam (${
                    PUBLISHED_ARTICLES.filter(
                      (a) => a.journalShort === 'Noor-e-Islam'
                    ).length
                  })`,
                },
              ] as const
            ).map((tab) => {
              const active = journalFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setJournalFilter(tab.key)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-emerald-700 via-teal-700 to-indigo-700 text-white shadow-md'
                      : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-teal-400 hover:bg-teal-50/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Rich Article Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredArticles.map((article) => {
            const globalIndex = PUBLISHED_ARTICLES.findIndex(
              (a) => a.id === article.id
            );
            const theme = ARTICLE_THEMES[globalIndex % ARTICLE_THEMES.length];
            const isCurrentlyOpen = globalIndex === activeIndex;

            return (
              <article
                key={article.id}
                className={`relative overflow-hidden rounded-2xl sm:rounded-3xl p-4 sm:p-6 pt-5 sm:pt-7 shadow-md hover:shadow-xl transition-all flex flex-col justify-between ${
                  theme.card
                } ${isCurrentlyOpen ? 'ring-2 ring-amber-400' : ''}`}
              >
                <div className={`absolute top-0 inset-x-0 h-2 ${theme.topBar}`} />

                <div>
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-2xs ${theme.badge}`}
                      >
                        {article.journalShort} • {article.year}
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-white/90 text-slate-800 border border-slate-200">
                        {article.category}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-slate-700">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      {article.publishedDate} • {article.pageCount} pp.
                    </span>
                  </div>

                  {/* Urdu Title */}
                  <p
                    dir="rtl"
                    lang="ur"
                    className="text-sm sm:text-lg font-bold text-slate-900 leading-loose text-right bg-white/85 border border-slate-200/80 rounded-xl px-3.5 py-2 mb-2.5"
                  >
                    {article.urduTitle}
                  </p>

                  {/* English Title */}
                  <h3 className="font-serif text-base sm:text-xl font-bold text-slate-950 leading-snug mb-1.5">
                    {article.title}
                  </h3>

                  {/* Journal & Recognition */}
                  <p className={`text-xs sm:text-sm font-bold leading-snug ${theme.accentText}`}>
                    {article.journal}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium mt-0.5 mb-3">
                    {article.volumeIssue} ({article.pages}) •{' '}
                    {article.issn ?? article.recognition}
                  </p>

                  {/* Authors */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    {article.authors.map((author) => (
                      <span
                        key={author.name}
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${
                          author.isPrimaryProfile
                            ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
                            : 'bg-white/90 text-slate-700 border-slate-200'
                        }`}
                      >
                        {author.name}
                      </span>
                    ))}
                  </div>

                  {/* Abstract */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3.5">
                    {article.abstract}
                  </p>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {article.keywords.map((kw) => (
                      <span
                        key={kw}
                        className={`text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${theme.pill}`}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-3.5 border-t border-slate-200/80 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectArticle(globalIndex, true)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-sm cursor-pointer transition-all ${
                        isCurrentlyOpen
                          ? 'bg-slate-900 text-amber-300 hover:bg-slate-800'
                          : theme.button
                      }`}
                    >
                      {isCurrentlyOpen ? (
                        <>
                          <ArrowUp className="w-4 h-4" />
                          <span>Open Above • Scroll to Reader</span>
                        </>
                      ) : (
                        <>
                          <BookOpenCheck className="w-4 h-4" />
                          <span>Read Full PDF Above</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        selectArticle(globalIndex, false);
                        setIsFullscreen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs font-bold cursor-pointer transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Full Screen</span>
                    </button>

                    <a
                      href={article.pdfPath}
                      download={article.downloadFileName}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-amber-50 text-slate-900 border border-amber-300 text-xs font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-700" />
                      <span>PDF ({article.fileSizeLabel})</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(article)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-bold cursor-pointer transition-colors"
                    >
                      {copiedId === article.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Cite</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Cross-Link CTA Banner to Research & Contact */}
        <div className="mt-10 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-900 to-indigo-950 text-white p-5 sm:p-8 shadow-xl border-2 border-amber-400/45 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Doctoral Dissertation, M.Phil. Theses &amp; Academic Peer Review</span>
            </span>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-white">
              Explore Doctoral Research or Request Academic Collaboration
            </h2>
            <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed">
              View Dr. Farooq Ali&apos;s Ph.D. dissertation on Mustadrak al-Hakim
              Seerah narrations, M.Phil. thesis work, or connect for journal peer
              review and thesis supervision.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/research"
              className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xs sm:text-sm transition-all"
            >
              Ph.D. &amp; M.Phil. Research
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-all"
            >
              Academic Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* FULL-SCREEN DISTRACTION-FREE PDF READER MODAL */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`Full screen PDF reader: ${activeArticle.title}`}
        >
          <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-indigo-950 border-b border-white/15 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-white">
            <div className="min-w-0 flex-1 pr-2">
              <span className="text-[10px] sm:text-xs font-bold text-amber-300 block">
                {activeArticle.journalShort} • {activeArticle.volumeIssue} •{' '}
                {activeArticle.publishedDate}
              </span>
              <h3 className="font-serif text-xs sm:text-base font-bold text-white truncate">
                {activeArticle.title}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Quick 1-4 switcher inside fullscreen */}
              <div className="hidden md:flex items-center gap-1 mr-1">
                {PUBLISHED_ARTICLES.map((art, idx) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => selectArticle(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      idx === activeIndex
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    #{idx + 1}
                  </button>
                ))}
              </div>

              <a
                href={activeArticle.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">New Tab</span>
              </a>

              <a
                href={activeArticle.pdfPath}
                download={activeArticle.downloadFileName}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>

              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/85 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer transition-colors"
                aria-label="Close Full Screen Reader"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          <div className="flex-1 w-full bg-slate-900">
            <iframe
              key={`fullscreen-${activeArticle.pdfPath}`}
              src={pdfViewerSrc}
              title={`Full Screen PDF Reader: ${activeArticle.title}`}
              className="w-full h-full border-0 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
