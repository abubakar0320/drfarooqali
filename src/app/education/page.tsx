import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { EDUCATION_TIMELINE } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'Education & Degrees',
  description:
    'Complete verified academic timeline of Dr. Farooq Ali: Ph.D. Islamic Studies (GCUF), M.Phil. (Minhaj University), M.Ed. & B.Ed. (AIOU), HEC-equivalent Shahadat-ul-Almia, B.A. (PU), and Hifz-ul-Quran.',
};

const DEGREE_PALETTES = [
  {
    topBar: 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500',
    card: 'bg-gradient-to-br from-purple-100/80 via-white to-fuchsia-50/65 border-2 border-purple-300 hover:border-purple-400',
    badge: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-transparent',
    institution: 'text-purple-900',
    standingBox: 'bg-purple-100/85 border-purple-300',
    courseIcon: 'text-purple-700',
    courseTile: 'bg-white/90 border-purple-200',
    courseDetail: 'text-purple-800',
    link: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white hover:from-purple-700 hover:to-fuchsia-700',
  },
  {
    topBar: 'bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500',
    card: 'bg-gradient-to-br from-blue-100/80 via-white to-indigo-50/65 border-2 border-blue-300 hover:border-indigo-400',
    badge: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent',
    institution: 'text-indigo-900',
    standingBox: 'bg-indigo-100/85 border-indigo-300',
    courseIcon: 'text-indigo-700',
    courseTile: 'bg-white/90 border-indigo-200',
    courseDetail: 'text-indigo-800',
    link: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700',
  },
  {
    topBar: 'bg-gradient-to-r from-teal-500 via-cyan-500 to-sky-500',
    card: 'bg-gradient-to-br from-teal-100/80 via-white to-cyan-50/65 border-2 border-teal-300 hover:border-teal-400',
    badge: 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white border-transparent',
    institution: 'text-teal-900',
    standingBox: 'bg-teal-100/85 border-teal-300',
    courseIcon: 'text-teal-700',
    courseTile: 'bg-white/90 border-teal-200',
    courseDetail: 'text-teal-800',
    link: 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white hover:from-teal-700 hover:to-cyan-700',
  },
  {
    topBar: 'bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500',
    card: 'bg-gradient-to-br from-emerald-100/80 via-white to-green-50/65 border-2 border-emerald-300 hover:border-emerald-400',
    badge: 'bg-gradient-to-r from-emerald-600 to-green-600 text-white border-transparent',
    institution: 'text-emerald-900',
    standingBox: 'bg-emerald-100/85 border-emerald-300',
    courseIcon: 'text-emerald-700',
    courseTile: 'bg-white/90 border-emerald-200',
    courseDetail: 'text-emerald-800',
    link: 'bg-gradient-to-r from-emerald-600 to-green-600 text-white hover:from-emerald-700 hover:to-green-700',
  },
];

const FOUNDATION_CARD_THEMES = [
  {
    topBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    card: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50/80 border-emerald-300',
    badge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent',
    institution: 'text-emerald-900',
    link: 'text-emerald-800 hover:text-emerald-950',
  },
  {
    topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    card: 'bg-gradient-to-br from-amber-50 via-white to-orange-50/80 border-amber-300',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-transparent',
    institution: 'text-amber-900',
    link: 'text-amber-800 hover:text-orange-950',
  },
  {
    topBar: 'bg-gradient-to-r from-sky-500 to-blue-500',
    card: 'bg-gradient-to-br from-sky-50 via-white to-blue-50/80 border-sky-300',
    badge: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white border-transparent',
    institution: 'text-sky-900',
    link: 'text-sky-800 hover:text-blue-950',
  },
  {
    topBar: 'bg-gradient-to-r from-violet-500 to-purple-500',
    card: 'bg-gradient-to-br from-violet-50 via-white to-purple-50/80 border-violet-300',
    badge: 'bg-gradient-to-r from-violet-600 to-purple-600 text-white border-transparent',
    institution: 'text-violet-900',
    link: 'text-violet-800 hover:text-purple-950',
  },
];

const EDUCATION_DOC_LINKS: Record<string, { label: string; docId: string }[]> = {
  'mufti-takhassus': [
    { label: 'Mufti Final Result', docId: 'gal-mufti-final' },
    { label: 'Saal Awwal Result', docId: 'gal-mufti-year1' },
  ],
  'tajweed-qiraat-wafaq': [
    { label: 'Tajweed & Qira’at Sanad', docId: 'gal-sanad-tajweed' },
  ],
  'phd-gcuf': [
    { label: 'Ph.D. Degree', docId: 'gal-phd' },
    { label: 'Ph.D. Transcript', docId: 'gal-phd-transcript' },
    { label: 'HEC Verification', docId: 'gal-verify-phd-gcuf' },
  ],
  'mphil-mul': [
    { label: 'M.Phil. Degree', docId: 'gal-mphil' },
    { label: 'M.Phil. Transcript', docId: 'gal-mphil-transcript' },
    { label: 'MUL Verification', docId: 'gal-verify-mphil-mul' },
  ],
  'med-aiou': [{ label: 'M.Ed. Transcript', docId: 'gal-med-transcript' }],
  'bed-aiou': [{ label: 'B.Ed. Result Card', docId: 'gal-bed-result' }],
  'almia-hec': [
    { label: 'HEC Equivalence', docId: 'gal-hec' },
    { label: 'Hadith Ijazah Sanad', docId: 'gal-hadith-ijazah' },
    { label: 'Almia Sanad (Bhera)', docId: 'gal-almia-bhera-degree' },
    { label: 'Almia Sanad (Tanzeem)', docId: 'gal-almia' },
    { label: 'Faraghat Sanad (Lahore)', docId: 'gal-faraghat-sherakot' },
    { label: 'Tanzeem Result', docId: 'gal-almia-tanzim-result' },
    { label: 'Bhera Result', docId: 'gal-almia-bhera-result' },
    { label: 'Tanzeem Verification', docId: 'gal-verify-almia-tanzim' },
    { label: 'Bhera Verification', docId: 'gal-verify-almia-bhera' },
  ],
  'ba-pu': [
    { label: 'B.A. Degree', docId: 'gal-ba' },
    { label: 'B.A. Result Card', docId: 'gal-ba-result' },
    { label: 'PU Verification', docId: 'gal-verify-ba-pu' },
  ],
  'fazil-arabic': [
    { label: 'BISE Diploma Sanad', docId: 'gal-fazil-bise-sanad' },
    { label: 'BISE Result Card', docId: 'gal-fazil-arabic' },
    { label: 'Fazil Sanad (Bhera)', docId: 'gal-fazil-bhera' },
    { label: 'Adeeb Sanad (Bhera)', docId: 'gal-adeeb-bhera' },
    { label: 'Fazil Verification', docId: 'gal-verify-fazil-bhera' },
    { label: 'Adeeb Verification', docId: 'gal-verify-adeeb-bhera' },
  ],
  'hifz-sanad': [{ label: 'Hifz Sanad Scan', docId: 'gal-hifz' }],
  'intermediate-matric': [
    { label: 'F.A. (12th) Result', docId: 'gal-12th-result' },
    { label: 'Matric (10th) Result', docId: 'gal-10th-result' },
  ],
};

export default function EducationPage() {
  const degreesWithCoursework = EDUCATION_TIMELINE.filter(
    (item) => item.coursework && item.coursework.length > 0
  );
  const foundationDegrees = EDUCATION_TIMELINE.filter(
    (item) => !item.coursework || item.coursework.length === 0
  );

  return (
    <div className="bg-gradient-to-b from-rose-50/60 via-amber-50/50 to-emerald-50/60 pb-12 sm:pb-16">
      {/* Header Banner — Deep Imperial Burgundy & Crimson */}
      <section className="bg-gradient-to-br from-rose-950 via-red-900 to-amber-900 text-white py-8 sm:py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-rose-200 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Education</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Academic Degrees &amp; Classical Sanads
          </h1>
          <p className="text-xs sm:text-base text-rose-100/95 max-w-3xl leading-relaxed">
            Verified chronology of doctoral, postgraduate, teacher-training, and traditional Islamic seminary qualifications from HEC-recognized Pakistani universities and Wafaq boards.
          </p>
        </div>
      </section>

      {/* HEC Equivalence Notice — Vivid Navy, Indigo & Gold */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-800 to-cyan-900 text-white p-4 sm:p-6 shadow-lg border-2 border-amber-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-xs sm:text-base text-white">
                HEC Equivalence Verified (Ref: No. 8-16/HEC/A&amp;A/2010/5485)
              </h2>
              <p className="text-[11px] sm:text-sm text-cyan-100/95 mt-0.5 leading-relaxed">
                Higher Education Commission (Pakistan) officially recognizes Dr. Farooq Ali&apos;s Shahadat-ul-Almia as equivalent to M.A. Arabic / Islamic Studies for college and university teaching and doctoral research.
              </p>
            </div>
          </div>
          <Link
            href="/credentials?doc=gal-hec#document-viewer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs shrink-0 shadow-md transition-all"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Inspect HEC Scan</span>
          </Link>
        </div>
      </section>

      {/* Postgraduate & Professional Degrees — 4 Rich Academic Hood Cards */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10 space-y-5 sm:space-y-6">
        {degreesWithCoursework.map((item, idx) => {
          const palette = DEGREE_PALETTES[idx % DEGREE_PALETTES.length];
          return (
            <article
              key={item.id}
              className={`relative overflow-hidden rounded-2xl sm:rounded-3xl p-4 sm:p-8 pt-6 sm:pt-9 shadow-lg transition-all ${palette.card}`}
            >
              <div className={`absolute top-0 inset-x-0 h-2 ${palette.topBar}`} />
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3.5 pb-4 sm:pb-5 border-b border-slate-200/80">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span
                      className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border shadow-2xs ${palette.badge}`}
                    >
                      {item.category}
                    </span>
                    <span className="text-[10px] sm:text-xs font-semibold text-amber-950 bg-amber-100 border border-amber-300 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900 pt-0.5">
                    {item.degree}
                  </h2>
                  <p className={`text-xs sm:text-base font-bold ${palette.institution}`}>
                    {item.institution}{' '}
                    <span className="text-slate-500 font-normal">• {item.location}</span>
                  </p>
                  {item.resultDate && (
                    <p className="text-[11px] sm:text-xs text-slate-600">{item.resultDate}</p>
                  )}
                </div>

                <div className={`lg:text-right border rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shrink-0 shadow-xs ${palette.standingBox}`}>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                    Academic Standing
                  </span>
                  <span className="text-xs sm:text-base font-bold text-slate-950 block mt-0.5">
                    {item.score}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-amber-900 block mt-0.5">
                    {item.highlight}
                  </span>
                </div>
              </div>

              {item.thesisTitle && (
                <div className="mt-3.5 sm:mt-4 rounded-2xl bg-gradient-to-r from-amber-100/90 to-orange-50/90 border-l-4 border-amber-500 p-3.5 sm:p-4 shadow-xs">
                  <span className="text-[10px] sm:text-xs font-bold text-amber-900 uppercase tracking-wider block mb-0.5">
                    Doctoral Thesis Title
                  </span>
                  <p className="text-xs sm:text-base font-bold text-slate-950">
                    &ldquo;{item.thesisTitle}&rdquo;
                  </p>
                </div>
              )}

              {item.coursework && item.coursework.length > 0 && (
                <div className="mt-4 sm:mt-5">
                  <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5 sm:mb-3 flex items-center gap-1.5">
                    <BookOpen className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${palette.courseIcon}`} />
                    Verified Transcript Subjects &amp; Examinations
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                    {item.coursework.map((cw) => (
                      <div
                        key={cw.title}
                        className={`rounded-xl border p-2.5 sm:p-3 text-[10px] sm:text-xs shadow-2xs ${palette.courseTile}`}
                      >
                        <span className="font-bold text-slate-900 block leading-snug">{cw.title}</span>
                        <span className={`font-semibold block mt-0.5 leading-snug ${palette.courseDetail}`}>
                          {cw.detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {item.certificateImage && (
                <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs text-slate-600 inline-flex items-center gap-1.5">
                    <GraduationCap className={`w-4 h-4 shrink-0 ${palette.courseIcon}`} />
                    <span>Verified Scans Available in Credentials Archive</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(EDUCATION_DOC_LINKS[item.id] ?? [{ label: 'Inspect Scan', docId: '' }]).map(
                      (docLink) => (
                        <Link
                          key={docLink.label}
                          href={
                            docLink.docId
                              ? `/credentials?doc=${docLink.docId}#document-viewer`
                              : '/credentials'
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-xs transition-all ${palette.link}`}
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>{docLink.label}</span>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {/* Undergraduate, Classical Sanads & Foundation Credentials — Vibrant Emerald & Teal Container */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-100 via-teal-100/75 to-cyan-100/80 border-2 border-emerald-300 p-4 sm:p-6 shadow-md">
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-emerald-950 mb-3 sm:mb-4">
            Undergraduate, Classical Sanads &amp; Foundation Credentials
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
            {foundationDegrees.map((item, idx) => {
              const cardTheme = FOUNDATION_CARD_THEMES[idx % FOUNDATION_CARD_THEMES.length];
              return (
                <article
                  key={item.id}
                  className={`relative overflow-hidden rounded-2xl border p-3 sm:p-6 pt-4 sm:pt-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-w-0 ${cardTheme.card}`}
                >
                  <div className={`absolute top-0 inset-x-0 h-1.5 ${cardTheme.topBar}`} />
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                      <span
                        className={`text-[9px] sm:text-xs font-bold px-2 py-0.5 rounded-full border ${cardTheme.badge}`}
                      >
                        {item.category}
                      </span>
                      <span className="text-[9px] sm:text-xs font-semibold text-slate-700 bg-white/90 border border-slate-200 px-2 py-0.5 rounded-full truncate max-w-full">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="font-serif text-xs sm:text-xl font-bold text-slate-900 leading-snug break-words">
                      {item.degree}
                    </h3>
                    <p className={`text-[10px] sm:text-sm font-bold mt-1 leading-snug ${cardTheme.institution}`}>
                      {item.institution}
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-600 mt-0.5">{item.location}</p>
                  </div>

                  <div className="pt-2.5 sm:pt-3 mt-3 border-t border-slate-200/70 space-y-1">
                    <span className="text-[10px] sm:text-sm font-bold text-slate-900 block leading-snug">
                      {item.score}
                    </span>
                    <span className="text-[10px] sm:text-xs font-semibold text-amber-800 block leading-snug">
                      {item.highlight}
                    </span>
                    {item.certificateImage && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                        {(
                          EDUCATION_DOC_LINKS[item.id] ?? [{ label: 'Inspect Scan', docId: '' }]
                        ).map((docLink) => (
                          <Link
                            key={docLink.label}
                            href={
                              docLink.docId
                                ? `/credentials?doc=${docLink.docId}#document-viewer`
                                : '/credentials'
                            }
                            className={`text-[10px] sm:text-xs font-bold inline-flex items-center gap-1 ${cardTheme.link}`}
                          >
                            <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>{docLink.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
