'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Archive,
  Check,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderLock,
  Lock,
  LogOut,
  Search,
  ShieldAlert,
  ShieldCheck,
  Square,
  X,
} from 'lucide-react';
import { PROFESSOR_PROFILE } from '@/data/profileData';
import {
  VAULT_CATEGORIES,
  type VaultCategory,
  type VaultDocument,
} from '@/data/vaultCatalog';

export type ClientVaultDocument = Omit<VaultDocument, 'storagePath'>;

interface VaultDashboardClientProps {
  documents: ClientVaultDocument[];
  username: string;
}

type CategorySelection = 'All' | VaultCategory;

const CATEGORY_THEMES: Record<
  VaultCategory,
  {
    tile: string;
    badge: string;
    card: string;
    accent: string;
  }
> = {
  'Personal & Identity': {
    tile: 'bg-gradient-to-br from-rose-100 via-white to-pink-50 border-rose-300 text-rose-950',
    badge: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white',
    card: 'bg-gradient-to-br from-rose-50/90 via-white to-pink-50/60 border-rose-200 hover:border-rose-400',
    accent: 'text-rose-800',
  },
  'University Degrees & Transcripts': {
    tile: 'bg-gradient-to-br from-indigo-100 via-white to-blue-50 border-indigo-300 text-indigo-950',
    badge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white',
    card: 'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/60 border-indigo-200 hover:border-indigo-400',
    accent: 'text-indigo-800',
  },
  'Islamic Sanads, Mufti & Boards': {
    tile: 'bg-gradient-to-br from-emerald-100 via-white to-teal-50 border-emerald-300 text-emerald-950',
    badge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white',
    card: 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 border-emerald-200 hover:border-emerald-400',
    accent: 'text-emerald-800',
  },
  'Official Verifications': {
    tile: 'bg-gradient-to-br from-purple-100 via-white to-fuchsia-50 border-purple-300 text-purple-950',
    badge: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white',
    card: 'bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/60 border-purple-200 hover:border-purple-400',
    accent: 'text-purple-800',
  },
  'Experience & Courses': {
    tile: 'bg-gradient-to-br from-amber-100 via-white to-orange-50 border-amber-300 text-amber-950',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white',
    card: 'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 border-amber-200 hover:border-amber-400',
    accent: 'text-amber-900',
  },
  'Research PDFs & Portrait': {
    tile: 'bg-gradient-to-br from-cyan-100 via-white to-sky-50 border-cyan-300 text-cyan-950',
    badge: 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white',
    card: 'bg-gradient-to-br from-cyan-50/90 via-white to-sky-50/60 border-cyan-200 hover:border-cyan-400',
    accent: 'text-cyan-900',
  },
};

function formatTotalSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function VaultDashboardClient({
  documents,
  username,
}: VaultDashboardClientProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] =
    useState<CategorySelection>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [privateOnlyFilter, setPrivateOnlyFilter] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewDocId, setPreviewDocId] = useState<string | null>(null);
  const [zipBusy, setZipBusy] = useState(false);
  const [zipError, setZipError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      if (selectedCategory !== 'All' && doc.category !== selectedCategory) {
        return false;
      }
      if (privateOnlyFilter && !doc.privateOnly) {
        return false;
      }
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.issuer.toLowerCase().includes(q) ||
        doc.year.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        doc.downloadName.toLowerCase().includes(q) ||
        doc.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [documents, selectedCategory, privateOnlyFilter, searchQuery]);

  const previewIndex = useMemo(() => {
    if (!previewDocId) return -1;
    return filteredDocs.findIndex((d) => d.id === previewDocId);
  }, [filteredDocs, previewDocId]);

  const previewDoc =
    previewIndex >= 0 ? filteredDocs[previewIndex] : null;

  const selectedTotalBytes = useMemo(() => {
    const set = new Set(selectedIds);
    return documents.reduce(
      (sum, doc) => (set.has(doc.id) ? sum + doc.sizeBytes : sum),
      0
    );
  }, [documents, selectedIds]);

  const privateOnlyCount = useMemo(
    () => documents.filter((d) => d.privateOnly).length,
    [documents]
  );

  useEffect(() => {
    if (!previewDocId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewDocId(null);
      } else if (e.key === 'ArrowRight' && filteredDocs.length > 0) {
        const idx = filteredDocs.findIndex((d) => d.id === previewDocId);
        const nextIdx = (idx + 1) % filteredDocs.length;
        setPreviewDocId(filteredDocs[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && filteredDocs.length > 0) {
        const idx = filteredDocs.findIndex((d) => d.id === previewDocId);
        const prevIdx = (idx - 1 + filteredDocs.length) % filteredDocs.length;
        setPreviewDocId(filteredDocs[prevIdx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewDocId, filteredDocs]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllVisible = () => {
    const visibleIds = filteredDocs.map((d) => d.id);
    setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
  };

  const clearSelection = () => setSelectedIds([]);

  async function downloadZipBundle(ids: string[], bundleName: string) {
    if (ids.length === 0 || zipBusy) return;
    setZipBusy(true);
    setZipError(null);
    try {
      const res = await fetch('/api/vault/zip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids, bundleName }),
      });

      if (res.status === 401) {
        router.refresh();
        return;
      }

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setZipError(err.error || 'Could not generate ZIP file.');
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Dr-Farooq-Ali-${bundleName}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setZipError('Network error while preparing ZIP download.');
    } finally {
      setZipBusy(false);
    }
  }

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch('/api/vault/logout', { method: 'POST' });
    } finally {
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-emerald-50/40 to-indigo-50/50 pb-16">
      {/* Executive Private Vault Header */}
      <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-indigo-950 text-white py-6 sm:py-9 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-lg shrink-0 bg-slate-800">
                <Image
                  src={PROFESSOR_PROFILE.portraitImage}
                  alt={PROFESSOR_PROFILE.shortName}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-200 text-[10px] sm:text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Vault Unlocked • @{username}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[10px] sm:text-xs font-bold">
                    <FolderLock className="w-3.5 h-3.5 text-amber-300" />
                    <span>{documents.length} Original Documents</span>
                  </span>
                </div>
                <h1 className="font-serif text-xl sm:text-3xl font-bold text-white leading-tight">
                  Dr. Farooq Ali — Private Document Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Download original full-resolution unmasked documents (CNIC, Domiciles, Nikah Nama, Degrees, Sanads, Verifications &amp; PDFs).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={zipBusy}
                onClick={() =>
                  downloadZipBundle(
                    documents.filter((d) => d.privateOnly).map((d) => d.id),
                    'Personal-IDs-CNIC-Domicile-Nikah'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 disabled:opacity-60 text-white text-xs font-bold shadow-md cursor-pointer transition-all"
              >
                <Archive className="w-3.5 h-3.5" />
                <span>Personal IDs ZIP ({privateOnlyCount})</span>
              </button>
              <button
                type="button"
                disabled={signingOut}
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-rose-600 border border-white/25 text-white text-xs font-bold shadow-sm cursor-pointer transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{signingOut ? 'Locking...' : 'Lock & Sign Out'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Summary Tiles */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-7">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {VAULT_CATEGORIES.map((category) => {
            const count = documents.filter((d) => d.category === category).length;
            const theme = CATEGORY_THEMES[category];
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setPrivateOnlyFilter(false);
                  setSelectedCategory(active ? 'All' : category);
                }}
                className={`rounded-2xl border-2 p-3 text-left transition-all cursor-pointer shadow-xs hover:shadow-md ${
                  theme.tile
                } ${active ? 'ring-2 ring-slate-900 scale-[1.01]' : ''}`}
              >
                <span className="block font-serif text-xl sm:text-2xl font-bold">
                  {count}
                </span>
                <span className="block text-[10px] sm:text-xs font-bold leading-snug mt-0.5">
                  {category}
                </span>
                {category === 'Personal & Identity' && (
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-rose-700 mt-1">
                    <Lock className="w-2.5 h-2.5" />
                    Private Only
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Search, Quick Filters & Multi-Select ZIP Bar */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5">
        <div className="rounded-2xl bg-white border-2 border-slate-200 p-3.5 sm:p-4 shadow-sm space-y-3">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CNIC, Domicile, Nikah Nama, PhD, Mufti, Tajweed, NCBA, Verification..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none text-xs sm:text-sm font-medium text-slate-900 bg-slate-50/70"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setPrivateOnlyFilter(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  selectedCategory === 'All' && !privateOnlyFilter
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All ({documents.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setPrivateOnlyFilter((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  privateOnlyFilter
                    ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-sm'
                    : 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Private Only ({privateOnlyCount})</span>
              </button>

              <button
                type="button"
                onClick={selectAllVisible}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold cursor-pointer transition-colors"
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Select Shown ({filteredDocs.length})</span>
              </button>
            </div>
          </div>

          {/* Bulk Selection Action Bar */}
          {selectedIds.length > 0 && (
            <div className="rounded-xl bg-gradient-to-r from-emerald-900 via-teal-900 to-indigo-900 text-white p-3 flex flex-wrap items-center justify-between gap-2.5 shadow-md">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <span className="w-6 h-6 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center text-xs font-extrabold">
                  {selectedIds.length}
                </span>
                <span>
                  document(s) selected ({formatTotalSize(selectedTotalBytes)})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearSelection}
                  className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  Clear
                </button>
                <button
                  type="button"
                  disabled={zipBusy}
                  onClick={() =>
                    downloadZipBundle(
                      selectedIds,
                      `Selected-${selectedIds.length}-Documents`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 disabled:opacity-60 text-slate-950 text-xs font-bold shadow-sm cursor-pointer transition-all"
                >
                  <Archive className="w-3.5 h-3.5" />
                  <span>
                    {zipBusy
                      ? 'Building ZIP...'
                      : `Download Selected ZIP (${selectedIds.length})`}
                  </span>
                </button>
              </div>
            </div>
          )}

          {zipError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-800 px-3 py-2 text-xs font-semibold">
              {zipError}
            </div>
          )}
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-5 sm:mt-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-3 px-1">
          <span>
            Showing <strong>{filteredDocs.length}</strong> of{' '}
            <strong>{documents.length}</strong> original documents
          </span>
          <span className="hidden sm:inline text-emerald-800">
            Click Preview to inspect or Download for original JPG / PDF
          </span>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-10 text-center">
            <p className="font-serif text-lg font-bold text-slate-900">
              No matching documents found
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setPrivateOnlyFilter(false);
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {filteredDocs.map((doc) => {
              const theme = CATEGORY_THEMES[doc.category];
              const isChecked = selectedIds.includes(doc.id);
              const fileUrl = `/api/vault/file/${doc.id}`;
              const downloadUrl = `/api/vault/file/${doc.id}?download=1`;

              return (
                <article
                  key={doc.id}
                  className={`rounded-2xl border-2 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between min-w-0 ${
                    theme.card
                  } ${isChecked ? 'ring-2 ring-emerald-600' : ''}`}
                >
                  <div>
                    {/* Preview Frame */}
                    <div
                      onClick={() => setPreviewDocId(doc.id)}
                      className="relative w-full aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer group"
                    >
                      {doc.ext === 'PDF' ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 text-white p-4 text-center">
                          <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                            <FileText className="w-6 h-6 text-amber-300" />
                          </div>
                          <span className="text-xs font-bold text-amber-200 uppercase tracking-wider">
                            Published Research PDF
                          </span>
                          <span className="text-[11px] text-slate-300 mt-1">
                            {doc.sizeLabel} • Click to Read Inline
                          </span>
                        </div>
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={fileUrl}
                          alt={doc.title}
                          loading="lazy"
                          className="w-full h-full object-contain p-1.5 group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      )}

                      {/* Top Overlay: Select Checkbox + Privacy Badges */}
                      <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSelect(doc.id);
                          }}
                          className={`p-1.5 rounded-lg border shadow-md cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-emerald-500 border-emerald-300 text-white'
                              : 'bg-black/65 border-white/30 text-white hover:bg-black/85'
                          }`}
                          aria-label={
                            isChecked
                              ? `Deselect ${doc.title}`
                              : `Select ${doc.title}`
                          }
                        >
                          {isChecked ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Square className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <div className="flex flex-wrap justify-end gap-1">
                          {doc.privateOnly && (
                            <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[9px] font-extrabold uppercase tracking-wider shadow-md border border-rose-300/50">
                              Private Only
                            </span>
                          )}
                          {!doc.privateOnly && doc.unredactedOriginal && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[9px] font-extrabold uppercase tracking-wider shadow-md">
                              Unmasked Original
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-md bg-black/75 text-white text-[9px] font-bold border border-white/20">
                            {doc.ext} • {doc.sizeLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="p-3 sm:p-3.5">
                      <div className="flex items-center justify-between gap-1.5 mb-1">
                        <span
                          className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-md truncate max-w-[68%] ${theme.badge}`}
                        >
                          {doc.category}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 truncate">
                          {doc.year}
                        </span>
                      </div>

                      <h2 className="font-serif text-sm font-bold text-slate-950 leading-snug line-clamp-2 mt-1">
                        {doc.title}
                      </h2>
                      <p
                        className={`text-[11px] font-semibold mt-1 line-clamp-1 ${theme.accent}`}
                      >
                        {doc.issuer}
                      </p>
                    </div>
                  </div>

                  {/* Direct Actions */}
                  <div className="px-3 pb-3 pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewDocId(doc.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={downloadUrl}
                      download={doc.downloadName}
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-xs transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Full-Screen Preview Modal (JPG Zoom or Inline PDF) */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-5"
          onClick={() => setPreviewDocId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewDoc.title}`}
        >
          <div
            className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-2 text-white mb-3 px-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 flex-1 pr-2">
              <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                <span className="text-[10px] sm:text-xs font-bold text-emerald-300">
                  {previewIndex + 1} of {filteredDocs.length} •{' '}
                  {previewDoc.category}
                </span>
                {previewDoc.privateOnly && (
                  <span className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">
                    PRIVATE ONLY
                  </span>
                )}
              </div>
              <h3 className="font-serif text-sm sm:text-lg font-bold text-amber-300 truncate">
                {previewDoc.title}
              </h3>
              <p className="text-[11px] text-slate-300 truncate">
                {previewDoc.issuer} • {previewDoc.ext} ({previewDoc.sizeLabel})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (previewIndex - 1 + filteredDocs.length) %
                    filteredDocs.length;
                  setPreviewDocId(filteredDocs[prevIdx].id);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextIdx = (previewIndex + 1) % filteredDocs.length;
                  setPreviewDocId(filteredDocs[nextIdx].id);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href={`/api/vault/file/${previewDoc.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Open Tab</span>
              </a>
              <a
                href={`/api/vault/file/${previewDoc.id}?download=1`}
                download={previewDoc.downloadName}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Original</span>
              </a>
              <button
                type="button"
                onClick={() => setPreviewDocId(null)}
                className="p-2 rounded-full bg-rose-500/85 hover:bg-rose-500 text-white cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="w-full max-w-6xl h-[76vh] sm:h-[82vh] rounded-2xl bg-slate-950 border border-white/15 overflow-hidden flex items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            {previewDoc.ext === 'PDF' ? (
              <iframe
                src={`/api/vault/file/${previewDoc.id}`}
                title={previewDoc.title}
                className="w-full h-full rounded-xl bg-white"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={`/api/vault/file/${previewDoc.id}`}
                alt={previewDoc.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
