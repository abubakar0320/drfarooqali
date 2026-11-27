import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { RESEARCH_DOMAINS, RESEARCH_HIGHLIGHTS } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'Research & Dissertation',
  description:
    'Doctoral dissertation on Mustadrak al-Hakim Seerah narrations, M.Phil. thesis work, and scholarly domains of Dr. Farooq Ali.',
};

export default function ResearchPage() {
  const doctoralThesis = RESEARCH_HIGHLIGHTS[0];
  const secondaryTheses = RESEARCH_HIGHLIGHTS.slice(1);

  return (
    <div className="bg-slate-50/40 pb-12 sm:pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-8 sm:py-14 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-emerald-300 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Research</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Doctoral Research &amp; Scholarly Domains
          </h1>
          <p className="text-xs sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            Methodological scholarship spanning Seerah historiography in Hadith literature, Quranic sciences, Sufism in post-modernity, interfaith theology, and comparative human rights law.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10 space-y-6">
        {/* Featured Ph.D. Dissertation Card */}
        <article className="rounded-2xl sm:rounded-3xl border bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white border-emerald-800 p-4 sm:p-8 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <ScrollText className="w-3.5 h-3.5" />
              {doctoralThesis.level}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-emerald-200">
              {doctoralThesis.year}
            </span>
          </div>

          <h2 className="font-serif text-xl sm:text-3xl font-bold mb-2 text-white leading-snug">
            {doctoralThesis.title}
          </h2>

          <p className="text-xs sm:text-sm font-semibold mb-3 sm:mb-4 text-amber-300">
            {doctoralThesis.institution} • {doctoralThesis.outcome}
          </p>

          <p className="text-xs sm:text-base leading-relaxed mb-4 sm:mb-5 text-slate-200">
            {doctoralThesis.abstract}
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {doctoralThesis.keyTopics.map((topic) => (
              <div
                key={topic}
                className="rounded-xl p-2.5 sm:p-3 text-[10px] sm:text-xs font-medium flex items-start gap-1.5 sm:gap-2 bg-white/5 border border-white/10 text-emerald-100"
              >
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 text-amber-400" />
                <span className="leading-snug">{topic}</span>
              </div>
            ))}
          </div>
        </article>

        {/* Secondary Theses (2-2 Grid on Mobile & Desktop) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
          {secondaryTheses.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl sm:rounded-3xl border bg-white text-slate-900 border-slate-200 p-3 sm:p-6 shadow-sm flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                    <ScrollText className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span className="truncate max-w-[120px] sm:max-w-none">{item.level}</span>
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-500">
                    {item.year}
                  </span>
                </div>

                <h2 className="font-serif text-xs sm:text-2xl font-bold mb-1.5 text-slate-900 leading-snug">
                  {item.title}
                </h2>

                <p className="text-[10px] sm:text-sm font-semibold mb-2.5 text-emerald-800 leading-snug">
                  {item.institution}
                </p>

                <p className="text-[10px] sm:text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 inline-block mb-3">
                  {item.outcome}
                </p>

                <p className="text-[11px] sm:text-sm leading-relaxed mb-3.5 text-slate-700 line-clamp-4 sm:line-clamp-none">
                  {item.abstract}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                {item.keyTopics.map((topic) => (
                  <div
                    key={topic}
                    className="rounded-lg p-2 text-[10px] sm:text-xs font-medium flex items-start gap-1.5 bg-slate-50 border border-slate-200/80 text-slate-800"
                  >
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 mt-0.5 shrink-0 text-emerald-700" />
                    <span className="leading-snug">{topic}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Scholarly Research Domains (2x3 Mobile, 3x2 Desktop) */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm">
          <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-2.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Academic Focus Areas</span>
          </div>
          <h2 className="font-serif text-xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">
            Six Pillars of Research &amp; Instruction
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
            {RESEARCH_DOMAINS.map((domain) => (
              <div
                key={domain.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-5 hover:bg-white hover:border-emerald-300 transition-all"
              >
                <h3 className="font-serif text-xs sm:text-lg font-bold text-emerald-950 mb-1.5 flex items-start gap-1.5 leading-snug">
                  <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>{domain.title}</span>
                </h3>
                <p className="text-[10px] sm:text-sm text-slate-600 leading-relaxed">
                  {domain.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Research Collaboration CTA */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-5 sm:p-9 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-amber-400/30">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-amber-300 mb-1">
              <Sparkles className="w-4 h-4 shrink-0" />
              Seminars, Thesis Reviews &amp; Conclave Invitations
            </span>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-white">
              Interested in Research Collaboration or Guest Lectures?
            </h2>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shrink-0 text-center transition-colors"
          >
            Request Academic Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
