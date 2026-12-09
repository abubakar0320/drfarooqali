import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Compass,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import {
  PUBLISHED_ARTICLES,
  RESEARCH_DOMAINS,
  RESEARCH_HIGHLIGHTS,
} from '@/data/profileData';

export const metadata: Metadata = {
  title: 'Research & Dissertation',
  description:
    'Doctoral dissertation on Mustadrak al-Hakim Seerah narrations, M.Phil. thesis work, and scholarly domains of Dr. Farooq Ali.',
};

const DOCTORAL_TOPICS_THEMES = [
  'bg-amber-400/15 border-amber-300/35 text-amber-100',
  'bg-cyan-400/15 border-cyan-300/35 text-cyan-100',
  'bg-pink-400/15 border-pink-300/35 text-pink-100',
  'bg-emerald-400/15 border-emerald-300/35 text-emerald-100',
];

const SECONDARY_THESIS_THEMES = [
  {
    topBar: 'bg-gradient-to-r from-sky-500 to-indigo-500',
    card: 'bg-gradient-to-br from-sky-100/85 via-white to-indigo-50/70 border-2 border-sky-300',
    badge: 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white border-transparent',
    institution: 'text-sky-900',
    topicBox: 'bg-white/90 border-sky-200',
    topicIcon: 'text-sky-600',
  },
  {
    topBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    card: 'bg-gradient-to-br from-emerald-100/85 via-white to-teal-50/70 border-2 border-emerald-300',
    badge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent',
    institution: 'text-emerald-900',
    topicBox: 'bg-white/90 border-emerald-200',
    topicIcon: 'text-emerald-600',
  },
];

const PILLAR_THEMES = [
  {
    card: 'bg-gradient-to-br from-emerald-100/85 via-white to-teal-50 border-emerald-300 hover:border-emerald-400',
    title: 'text-emerald-950',
    iconBadge: 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white',
  },
  {
    card: 'bg-gradient-to-br from-indigo-100/85 via-white to-blue-50 border-indigo-300 hover:border-indigo-400',
    title: 'text-indigo-950',
    iconBadge: 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white',
  },
  {
    card: 'bg-gradient-to-br from-rose-100/85 via-white to-pink-50 border-rose-300 hover:border-rose-400',
    title: 'text-rose-950',
    iconBadge: 'bg-gradient-to-br from-rose-600 to-pink-600 text-white',
  },
  {
    card: 'bg-gradient-to-br from-amber-100/85 via-white to-orange-50 border-amber-300 hover:border-amber-400',
    title: 'text-amber-950',
    iconBadge: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
  },
  {
    card: 'bg-gradient-to-br from-teal-100/85 via-white to-cyan-50 border-teal-300 hover:border-teal-400',
    title: 'text-teal-950',
    iconBadge: 'bg-gradient-to-br from-teal-600 to-cyan-600 text-white',
  },
  {
    card: 'bg-gradient-to-br from-purple-100/85 via-white to-fuchsia-50 border-purple-300 hover:border-purple-400',
    title: 'text-purple-950',
    iconBadge: 'bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white',
  },
];

export default function ResearchPage() {
  const doctoralThesis = RESEARCH_HIGHLIGHTS[0];
  const secondaryTheses = RESEARCH_HIGHLIGHTS.slice(1);

  return (
    <div className="bg-gradient-to-b from-purple-50/70 via-amber-50/50 to-cyan-50/60 pb-12 sm:pb-16">
      {/* Banner — Deep Royal Purple, Violet & Fuchsia */}
      <section className="bg-gradient-to-br from-purple-950 via-violet-900 to-fuchsia-950 text-white py-8 sm:py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-purple-200 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Research</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Doctoral Research &amp; Scholarly Domains
          </h1>
          <p className="text-xs sm:text-base text-purple-100/95 max-w-3xl leading-relaxed">
            Methodological scholarship spanning Seerah historiography in Hadith literature, Quranic sciences, Sufism in post-modernity, interfaith theology, and comparative human rights law.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10 space-y-6">
        {/* Featured Ph.D. Dissertation Card — Deep Burgundy, Crimson & Amber Gold */}
        <article className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-rose-950 via-red-950 to-amber-950 text-white border-2 border-amber-400/50 p-4 sm:p-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-sm">
              <ScrollText className="w-3.5 h-3.5" />
              {doctoralThesis.level}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-amber-200">
              {doctoralThesis.year}
            </span>
          </div>

          <h2 className="font-serif text-xl sm:text-3xl font-bold mb-2 text-white leading-snug">
            {doctoralThesis.title}
          </h2>

          <p className="text-xs sm:text-sm font-semibold mb-3 sm:mb-4 text-amber-300">
            {doctoralThesis.institution} • {doctoralThesis.outcome}
          </p>

          <p className="text-xs sm:text-base leading-relaxed mb-4 sm:mb-5 text-rose-100">
            {doctoralThesis.abstract}
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {doctoralThesis.keyTopics.map((topic, idx) => {
              const topicTheme = DOCTORAL_TOPICS_THEMES[idx % DOCTORAL_TOPICS_THEMES.length];
              return (
                <div
                  key={topic}
                  className={`rounded-xl p-2.5 sm:p-3 text-[10px] sm:text-xs font-medium flex items-start gap-1.5 sm:gap-2 border ${topicTheme}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 text-amber-300" />
                  <span className="leading-snug">{topic}</span>
                </div>
              );
            })}
          </div>
        </article>

        {/* Secondary Theses — Distinct Sky/Indigo & Emerald/Teal Cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
          {secondaryTheses.map((item, idx) => {
            const theme = SECONDARY_THESIS_THEMES[idx % SECONDARY_THESIS_THEMES.length];
            return (
              <article
                key={item.id}
                className={`relative overflow-hidden rounded-2xl sm:rounded-3xl text-slate-900 p-3 sm:p-6 pt-4 sm:pt-7 shadow-lg flex flex-col justify-between min-w-0 ${theme.card}`}
              >
                <div className={`absolute top-0 inset-x-0 h-2 ${theme.topBar}`} />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                    <span
                      className={`inline-flex items-center gap-1 text-[9px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border shadow-2xs ${theme.badge}`}
                    >
                      <ScrollText className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span className="truncate max-w-[120px] sm:max-w-none">{item.level}</span>
                    </span>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-600">
                      {item.year}
                    </span>
                  </div>

                  <h2 className="font-serif text-xs sm:text-2xl font-bold mb-1.5 text-slate-900 leading-snug">
                    {item.title}
                  </h2>

                  <p className={`text-[10px] sm:text-sm font-bold mb-2.5 leading-snug ${theme.institution}`}>
                    {item.institution}
                  </p>

                  <p className="text-[10px] sm:text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 rounded-lg px-2.5 py-1 inline-block mb-3">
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
                      className={`rounded-lg p-2 text-[10px] sm:text-xs font-semibold flex items-start gap-1.5 border text-slate-800 shadow-2xs ${theme.topicBox}`}
                    >
                      <CheckCircle2 className={`w-3 h-3 sm:w-3.5 sm:h-3.5 mt-0.5 shrink-0 ${theme.topicIcon}`} />
                      <span className="leading-snug">{topic}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Scholarly Research Domains — Warm Amber/Gold Container + 6 Vivid Jewel Pillars */}
        <div className="bg-gradient-to-br from-amber-100/85 via-orange-50/60 to-yellow-100/70 rounded-2xl sm:rounded-3xl border-2 border-amber-300 p-4 sm:p-8 shadow-lg">
          <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1 rounded-full shadow-sm mb-2.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Academic Focus Areas</span>
          </div>
          <h2 className="font-serif text-xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">
            Six Pillars of Research &amp; Instruction
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
            {RESEARCH_DOMAINS.map((domain, idx) => {
              const pillar = PILLAR_THEMES[idx % PILLAR_THEMES.length];
              return (
                <div
                  key={domain.title}
                  className={`rounded-2xl border p-3 sm:p-5 shadow-sm hover:shadow-md transition-all ${pillar.card}`}
                >
                  <h3 className={`font-serif text-xs sm:text-lg font-bold mb-1.5 flex items-start gap-2 leading-snug ${pillar.title}`}>
                    <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 shadow-xs ${pillar.iconBadge}`}>
                      <BookOpen className="w-3.5 h-3.5" />
                    </span>
                    <span>{domain.title}</span>
                  </h3>
                  <p className="text-[10px] sm:text-sm text-slate-700 leading-relaxed">
                    {domain.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Published Peer-Reviewed Research Articles — Direct Inline PDF Links */}
        <div className="bg-gradient-to-br from-emerald-100/85 via-white to-teal-100/70 rounded-2xl sm:rounded-3xl border-2 border-emerald-300 p-4 sm:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5 sm:mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-1 rounded-full shadow-sm mb-2">
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>Peer-Reviewed Journal Publications ({PUBLISHED_ARTICLES.length})</span>
              </span>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-slate-900">
                Published Research Articles — Read Full PDF Online
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white text-xs sm:text-sm font-bold shadow-sm transition-all w-fit"
            >
              <span>Open Articles PDF Reader</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
            {PUBLISHED_ARTICLES.map((article, idx) => {
              const cardStyles = [
                'border-emerald-200 hover:border-emerald-400 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/50',
                'border-indigo-200 hover:border-indigo-400 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/50',
                'border-amber-200 hover:border-amber-400 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50',
                'border-rose-200 hover:border-rose-400 bg-gradient-to-br from-rose-50/80 via-white to-fuchsia-50/50',
              ][idx % 4];
              return (
                <div
                  key={article.id}
                  className={`rounded-2xl border-2 p-3.5 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${cardStyles}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                      <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-300">
                        {article.journalShort} • {article.publishedDate}
                      </span>
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-600">
                        {article.pageCount} Pages • {article.pages}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      lang="ur"
                      className="text-xs sm:text-sm font-bold text-emerald-950 text-right leading-relaxed mb-1.5 line-clamp-2"
                    >
                      {article.urduTitle}
                    </p>
                    <h3 className="font-serif text-sm sm:text-lg font-bold text-slate-950 leading-snug mb-1.5">
                      {article.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-600 font-medium mb-3">
                      {article.journal} • {article.volumeIssue}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-600">
                      {article.category}
                    </span>
                    <Link
                      href={`/articles?article=${article.slug}#pdf-reader`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-bold shadow-xs transition-all shrink-0"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5" />
                      <span>Read PDF</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Research Collaboration CTA — Deep Ocean Teal, Cyan & Blue */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-teal-900 via-cyan-800 to-blue-900 text-white p-5 sm:p-9 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-2 border-amber-300/50">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-cyan-200 mb-1">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              Seminars, Thesis Reviews &amp; Conclave Invitations
            </span>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-white">
              Interested in Research Collaboration or Guest Lectures?
            </h2>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs sm:text-sm shrink-0 text-center shadow-lg transition-all"
          >
            Request Academic Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
