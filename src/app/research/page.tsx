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
            <span className="text-amber-300 font-semibold">Research</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Doctoral Research &amp; Scholarly Domains
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            Methodological scholarship spanning Seerah historiography in Hadith literature, Quranic sciences, Sufism in post-modernity, interfaith theology, and comparative human rights law.
          </p>
        </div>
      </section>

      {/* Research Theses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
        {RESEARCH_HIGHLIGHTS.map((item, idx) => (
          <article
            key={item.id}
            className={`rounded-3xl border p-6 sm:p-8 shadow-sm ${
              idx === 0
                ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white border-emerald-800 shadow-xl'
                : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                  idx === 0
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                    : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                }`}
              >
                <ScrollText className="w-3.5 h-3.5" />
                {item.level}
              </span>
              <span
                className={`text-xs font-semibold ${
                  idx === 0 ? 'text-emerald-200' : 'text-slate-500'
                }`}
              >
                {item.year}
              </span>
            </div>

            <h2
              className={`font-serif text-xl sm:text-3xl font-bold mb-2 ${
                idx === 0 ? 'text-white' : 'text-slate-900'
              }`}
            >
              {item.title}
            </h2>

            <p
              className={`text-xs sm:text-sm font-semibold mb-4 ${
                idx === 0 ? 'text-amber-300' : 'text-emerald-800'
              }`}
            >
              {item.institution} • {item.outcome}
            </p>

            <p
              className={`text-sm sm:text-base leading-relaxed mb-5 ${
                idx === 0 ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {item.abstract}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {item.keyTopics.map((topic) => (
                <div
                  key={topic}
                  className={`rounded-xl p-3 text-xs font-medium flex items-start gap-2 ${
                    idx === 0
                      ? 'bg-white/5 border border-white/10 text-emerald-100'
                      : 'bg-slate-50 border border-slate-200/80 text-slate-800'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      idx === 0 ? 'text-amber-400' : 'text-emerald-700'
                    }`}
                  />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </article>
        ))}

        {/* Scholarly Research Domains */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm mt-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Academic Focus Areas</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
            Six Pillars of Research &amp; Instruction
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RESEARCH_DOMAINS.map((domain) => (
              <div
                key={domain.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:bg-white hover:border-emerald-300 transition-all"
              >
                <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{domain.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {domain.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Research Collaboration CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-7 sm:p-9 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-5 border border-amber-400/30">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 mb-1.5">
              <Sparkles className="w-4 h-4" />
              Seminars, Thesis Reviews &amp; Conclave Invitations
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Interested in Research Collaboration or Guest Lectures?
            </h2>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shrink-0 text-center transition-colors"
          >
            Request Academic Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
