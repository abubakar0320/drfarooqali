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

export default function EducationPage() {
  const degreesWithCoursework = EDUCATION_TIMELINE.filter(
    (item) => item.coursework && item.coursework.length > 0
  );
  const foundationDegrees = EDUCATION_TIMELINE.filter(
    (item) => !item.coursework || item.coursework.length === 0
  );

  return (
    <div className="bg-slate-50/40 pb-12 sm:pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-8 sm:py-14 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-emerald-300 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Education</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Academic Degrees &amp; Classical Sanads
          </h1>
          <p className="text-xs sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            Verified chronology of doctoral, postgraduate, teacher-training, and traditional Islamic seminary qualifications from HEC-recognized Pakistani universities and Wafaq boards.
          </p>
        </div>
      </section>

      {/* HEC Equivalence Notice */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        <div className="rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-4 sm:p-6 shadow-md border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-xs sm:text-base text-white">
                HEC Equivalence Verified (Ref: No. 8-16/HEC/A&amp;A/2010/5485)
              </h2>
              <p className="text-[11px] sm:text-sm text-emerald-100/90 mt-0.5 leading-relaxed">
                Higher Education Commission (Pakistan) officially recognizes Dr. Farooq Ali&apos;s Shahadat-ul-Almia as equivalent to M.A. Arabic / Islamic Studies for college and university teaching and doctoral research.
              </p>
            </div>
          </div>
          <Link
            href="/credentials"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shrink-0 transition-colors"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>View Scans</span>
          </Link>
        </div>
      </section>

      {/* Postgraduate & Professional Degrees with Transcript Coursework (2-2 coursework cards on mobile) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10 space-y-5 sm:space-y-6">
        {degreesWithCoursework.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm hover:border-emerald-300 transition-colors"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3.5 pb-4 sm:pb-5 border-b border-slate-100">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                    {item.category}
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                    {item.period}
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900 pt-0.5">
                  {item.degree}
                </h2>
                <p className="text-xs sm:text-base font-semibold text-emerald-800">
                  {item.institution}{' '}
                  <span className="text-slate-400 font-normal">• {item.location}</span>
                </p>
                {item.resultDate && (
                  <p className="text-[11px] sm:text-xs text-slate-500">{item.resultDate}</p>
                )}
              </div>

              <div className="lg:text-right bg-slate-50 border border-slate-200/80 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shrink-0">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  Academic Standing
                </span>
                <span className="text-xs sm:text-base font-bold text-slate-900 block mt-0.5">
                  {item.score}
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-amber-800 block mt-0.5">
                  {item.highlight}
                </span>
              </div>
            </div>

            {item.thesisTitle && (
              <div className="mt-3.5 sm:mt-4 rounded-2xl bg-amber-50/60 border-l-4 border-amber-500 p-3.5 sm:p-4">
                <span className="text-[10px] sm:text-xs font-bold text-amber-900 uppercase tracking-wider block mb-0.5">
                  Doctoral Thesis Title
                </span>
                <p className="text-xs sm:text-base font-bold text-slate-900">
                  &ldquo;{item.thesisTitle}&rdquo;
                </p>
              </div>
            )}

            {item.coursework && item.coursework.length > 0 && (
              <div className="mt-4 sm:mt-5">
                <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 sm:mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700" />
                  Verified Transcript Subjects &amp; Examinations
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                  {item.coursework.map((cw) => (
                    <div
                      key={cw.title}
                      className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 sm:p-3 text-[10px] sm:text-xs"
                    >
                      <span className="font-bold text-slate-900 block leading-snug">{cw.title}</span>
                      <span className="text-emerald-800 font-medium block mt-0.5 leading-snug">
                        {cw.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {item.certificateImage && (
              <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Archived in Credentials Gallery</span>
                </span>
                <Link
                  href="/credentials"
                  className="text-xs font-bold text-emerald-800 hover:text-amber-700 inline-flex items-center gap-1"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Inspect Scan</span>
                </Link>
              </div>
            )}
          </article>
        ))}

        {/* Undergraduate, Sanads & Board Degrees (2-2 Card Grid Mobile & Desktop) */}
        <div className="pt-2">
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4">
            Undergraduate, Classical Sanads &amp; Foundation Credentials
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
            {foundationDegrees.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-6 shadow-sm hover:border-emerald-300 transition-colors flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                    <span className="text-[9px] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                      {item.category}
                    </span>
                    <span className="text-[9px] sm:text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full truncate max-w-full">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="font-serif text-xs sm:text-xl font-bold text-slate-900 leading-snug break-words">
                    {item.degree}
                  </h3>
                  <p className="text-[10px] sm:text-sm font-semibold text-emerald-800 mt-1 leading-snug">
                    {item.institution}
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{item.location}</p>
                </div>

                <div className="pt-2.5 sm:pt-3 mt-3 border-t border-slate-100 space-y-1">
                  <span className="text-[10px] sm:text-sm font-bold text-slate-900 block leading-snug">
                    {item.score}
                  </span>
                  <span className="text-[10px] sm:text-xs font-medium text-amber-800 block leading-snug">
                    {item.highlight}
                  </span>
                  {item.certificateImage && (
                    <Link
                      href="/credentials"
                      className="text-[10px] sm:text-xs font-bold text-emerald-800 hover:text-amber-700 inline-flex items-center gap-1 pt-1"
                    >
                      <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>Inspect Scan</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
