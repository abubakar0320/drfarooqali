import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  Mail,
  MapPin,
  Maximize2,
  ScrollText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AFFILIATIONS,
  CREDENTIAL_GALLERY,
  EDUCATION_TIMELINE,
  EXPERIENCE_LIST,
  HERO_HIGHLIGHTS,
  PROFESSOR_PROFILE,
  PUBLISHED_ARTICLES,
  RESEARCH_HIGHLIGHTS,
} from '@/data/profileData';

const HERO_STAT_THEMES = [
  'bg-amber-400/15 border-amber-300/35 text-amber-300',
  'bg-cyan-400/15 border-cyan-300/35 text-cyan-300',
  'bg-fuchsia-400/15 border-fuchsia-300/35 text-fuchsia-300',
  'bg-emerald-400/15 border-emerald-300/35 text-emerald-300',
];

const AFFILIATION_CARD_THEMES = [
  {
    card: 'bg-gradient-to-br from-emerald-100/90 via-white to-teal-50 border-emerald-300',
    iconBox: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md',
    roleText: 'text-emerald-800',
  },
  {
    card: 'bg-gradient-to-br from-blue-100/90 via-white to-sky-50 border-blue-300',
    iconBox: 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md',
    roleText: 'text-blue-800',
  },
  {
    card: 'bg-gradient-to-br from-violet-100/90 via-white to-fuchsia-50 border-violet-300',
    iconBox: 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-md',
    roleText: 'text-violet-800',
  },
  {
    card: 'bg-gradient-to-br from-amber-100/90 via-white to-orange-50 border-amber-300',
    iconBox: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md',
    roleText: 'text-amber-800',
  },
];

const HOME_EXPERIENCE_THEMES = [
  {
    topBar: 'bg-gradient-to-r from-indigo-500 to-blue-500',
    card: 'bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 border-indigo-200 hover:border-indigo-400',
    activeBadge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-transparent',
    institution: 'text-indigo-800',
  },
  {
    topBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    card: 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-200 hover:border-emerald-400',
    activeBadge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent',
    institution: 'text-emerald-800',
  },
  {
    topBar: 'bg-gradient-to-r from-rose-500 to-pink-500',
    card: 'bg-gradient-to-br from-rose-50/90 via-white to-pink-50/70 border-rose-200 hover:border-rose-400',
    activeBadge: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white border-transparent',
    institution: 'text-rose-800',
  },
  {
    topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    card: 'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-amber-200 hover:border-amber-400',
    activeBadge: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent',
    institution: 'text-amber-900',
  },
];

const DOCTORAL_TOPIC_THEMES = [
  'bg-amber-400/15 border-amber-300/35 text-amber-100',
  'bg-cyan-400/15 border-cyan-300/35 text-cyan-100',
  'bg-pink-400/15 border-pink-300/35 text-pink-100',
  'bg-emerald-400/15 border-emerald-300/35 text-emerald-100',
];

const HOME_EDU_CARD_THEMES = [
  {
    topBar: 'bg-gradient-to-r from-purple-500 to-fuchsia-500',
    card: 'bg-gradient-to-br from-purple-100/75 via-white to-fuchsia-50/70 border-purple-200 hover:border-purple-400',
    badge: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-transparent',
    institution: 'text-purple-900',
    highlight: 'text-purple-700',
  },
  {
    topBar: 'bg-gradient-to-r from-blue-500 to-indigo-500',
    card: 'bg-gradient-to-br from-blue-100/75 via-white to-indigo-50/70 border-blue-200 hover:border-blue-400',
    badge: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent',
    institution: 'text-blue-900',
    highlight: 'text-indigo-700',
  },
  {
    topBar: 'bg-gradient-to-r from-teal-500 to-cyan-500',
    card: 'bg-gradient-to-br from-teal-100/75 via-white to-cyan-50/70 border-teal-200 hover:border-teal-400',
    badge: 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white border-transparent',
    institution: 'text-teal-900',
    highlight: 'text-teal-700',
  },
  {
    topBar: 'bg-gradient-to-r from-emerald-500 to-green-500',
    card: 'bg-gradient-to-br from-emerald-100/75 via-white to-green-50/70 border-emerald-200 hover:border-emerald-400',
    badge: 'bg-gradient-to-r from-emerald-600 to-green-600 text-white border-transparent',
    institution: 'text-emerald-900',
    highlight: 'text-emerald-700',
  },
  {
    topBar: 'bg-gradient-to-r from-rose-500 to-pink-500',
    card: 'bg-gradient-to-br from-rose-100/75 via-white to-pink-50/70 border-rose-200 hover:border-rose-400',
    badge: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white border-transparent',
    institution: 'text-rose-900',
    highlight: 'text-rose-700',
  },
  {
    topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
    card: 'bg-gradient-to-br from-amber-100/75 via-white to-orange-50/70 border-amber-200 hover:border-amber-400',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-transparent',
    institution: 'text-amber-900',
    highlight: 'text-orange-700',
  },
];

const HOME_EXP_DOC_IDS: Record<string, string> = {
  'ncbae-lahore': 'gal-ncbae',
  'jamia-shere-rabbani': 'gal-jamia',
  'govt-high-school': 'gal-govt-school',
  'mcmt-manawala': 'gal-mcmt',
};

const HOME_EDU_DOC_IDS: Record<string, string> = {
  'mufti-takhassus': 'gal-mufti-final',
  'tajweed-qiraat-wafaq': 'gal-sanad-tajweed',
  'phd-gcuf': 'gal-phd',
  'mphil-mul': 'gal-mphil',
  'med-aiou': 'gal-med-transcript',
  'bed-aiou': 'gal-bed-result',
  'almia-hec': 'gal-hec',
  'ba-pu': 'gal-ba',
};

const HOME_DOC_CATEGORY_STYLES: Record<
  string,
  { badge: string; border: string; issuer: string; shortLabel: string }
> = {
  'University Degrees & Transcripts': {
    badge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white',
    border: 'border-indigo-200 hover:border-indigo-400 bg-gradient-to-br from-indigo-50/70 via-white to-blue-50/50',
    issuer: 'text-indigo-800',
    shortLabel: 'Degree / Transcript',
  },
  'Islamic Sanads, Mufti & Boards': {
    badge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white',
    border: 'border-emerald-200 hover:border-emerald-400 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/50',
    issuer: 'text-emerald-800',
    shortLabel: 'Sanad / Mufti / Board',
  },
  'Official Verifications': {
    badge: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white',
    border: 'border-purple-200 hover:border-purple-400 bg-gradient-to-br from-purple-50/70 via-white to-fuchsia-50/50',
    issuer: 'text-purple-900',
    shortLabel: 'Verification',
  },
  'Experience & Certifications': {
    badge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white',
    border: 'border-amber-200 hover:border-amber-400 bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50',
    issuer: 'text-amber-900',
    shortLabel: 'Experience / Cert',
  },
};

export default function HomePage() {
  const doctoralWork = RESEARCH_HIGHLIGHTS[0];

  return (
    <div className="bg-white text-slate-900">
      {/* 1. HERO SECTION — Vivid Royal Emerald, Teal & Luminous Jewel Accents */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 text-white py-8 sm:py-16 lg:py-22">
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
          style={{
            backgroundImage:
              'radial-gradient(circle at 82% 18%, rgba(251, 191, 36, 0.28), transparent 42%), radial-gradient(circle at 18% 75%, rgba(34, 211, 238, 0.24), transparent 48%), radial-gradient(circle at 52% 45%, rgba(16, 185, 129, 0.22), transparent 52%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Identity Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400/25 to-cyan-400/20 border border-amber-300/45 text-amber-200 text-[11px] sm:text-sm font-semibold">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
                <span>Assistant Professor • Islamic Studies • HEC-Recognized Scholar</span>
              </div>

              <div>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15] mb-2">
                  Dr. Farooq Ali
                </h1>
                <p className="text-sm sm:text-xl font-semibold text-amber-300">
                  Dr. Peer Abu Ahmad Farooq Ali Rabbani
                </p>
              </div>

              <p className="text-xs sm:text-base text-cyan-100 font-medium leading-relaxed">
                {PROFESSOR_PROFILE.subtitle}
              </p>

              <p className="text-xs sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {PROFESSOR_PROFILE.heroSummary}
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <Link
                  href="/about"
                  className="col-span-2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-all"
                >
                  <span>Explore Academic Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/articles"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-gradient-to-r from-emerald-500/85 to-teal-500/85 hover:from-emerald-400 hover:to-teal-400 text-white border border-emerald-200/40 font-semibold text-xs sm:text-sm transition-all shadow-md"
                >
                  <BookOpenCheck className="w-4 h-4 text-amber-200 shrink-0" />
                  <span>Read Articles</span>
                </Link>
                <Link
                  href="/credentials"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-violet-600/80 to-indigo-600/80 hover:from-violet-500 hover:to-indigo-500 text-white border border-violet-300/40 font-semibold text-xs sm:text-sm transition-all shadow-md"
                >
                  <FileCheck2 className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>All {CREDENTIAL_GALLERY.length} Documents</span>
                </Link>
                <Link
                  href="/contact"
                  className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-gradient-to-r from-cyan-500/80 to-sky-500/80 hover:from-cyan-400 hover:to-sky-400 text-white border border-cyan-200/40 font-semibold text-xs sm:text-sm transition-all shadow-md"
                >
                  <Mail className="w-4 h-4 text-amber-200 shrink-0" />
                  <span>Contact</span>
                </Link>
              </div>

              {/* Metric Highlights (4 Luminous Jewel Glass Tiles) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-4 sm:pt-6 border-t border-white/15">
                {HERO_HIGHLIGHTS.map((stat, idx) => {
                  const statClass = HERO_STAT_THEMES[idx % HERO_STAT_THEMES.length];
                  return (
                    <div
                      key={stat.label}
                      className={`rounded-xl border px-3 py-2.5 sm:px-3.5 sm:py-3 backdrop-blur-xs shadow-sm ${statClass}`}
                    >
                      <span className="block font-serif text-base sm:text-xl font-bold">
                        {stat.value}
                      </span>
                      <span className="block text-[10px] sm:text-xs text-white/90 mt-0.5">
                        {stat.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Portrait Card */}
            <div className="lg:col-span-5">
              <div className="max-w-[270px] sm:max-w-sm lg:max-w-md mx-auto bg-gradient-to-br from-amber-400/35 via-teal-400/20 to-purple-500/30 border border-amber-300/45 rounded-3xl p-3 sm:p-5 backdrop-blur-md shadow-2xl">
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-white/60 shadow-inner">
                  <Image
                    src={PROFESSOR_PROFILE.portraitImage}
                    alt={PROFESSOR_PROFILE.fullName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 80vw, 420px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-gradient-to-r from-slate-950/90 via-indigo-950/90 to-emerald-950/90 backdrop-blur-md text-white rounded-xl p-2.5 sm:p-3 border border-amber-300/40">
                    <span className="text-[9px] sm:text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                      Current Appointment
                    </span>
                    <span className="text-[11px] sm:text-sm font-semibold block mt-0.5 leading-snug">
                      Assistant Professor • NCBA&amp;E DHA Lahore
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-cyan-300 inline-flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      Lahore &amp; Manawala, Pakistan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL AFFILIATIONS STRIP — Vivid Sky, Cyan & Indigo */}
      <section className="bg-gradient-to-r from-sky-100 via-cyan-100/80 to-indigo-100 border-b-2 border-sky-200 py-5 sm:py-7">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {AFFILIATIONS.map((aff, idx) => {
              const theme = AFFILIATION_CARD_THEMES[idx % AFFILIATION_CARD_THEMES.length];
              return (
                <div
                  key={aff.name}
                  className={`rounded-xl border p-3 sm:px-4 sm:py-3.5 shadow-sm flex flex-col sm:flex-row items-start gap-2 sm:gap-3 ${theme.card}`}
                >
                  <div
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 ${theme.iconBox}`}
                  >
                    <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[11px] sm:text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {aff.name}
                    </h2>
                    <p className={`text-[10px] sm:text-xs font-semibold mt-0.5 leading-snug ${theme.roleText}`}>
                      {aff.role}
                    </p>
                    <p className="text-[10px] text-slate-600 mt-0.5">{aff.since}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED ACADEMIC & LEADERSHIP POSITIONS — Rich Indigo & Blue */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-indigo-100/85 via-blue-50 to-violet-100/80 border-b border-indigo-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 sm:mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 to-blue-600 px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                <Briefcase className="w-3.5 h-3.5" />
                Academic Appointments &amp; Leadership
              </span>
              <h2 className="font-serif text-xl sm:text-4xl font-bold text-slate-900">
                Teaching Experience &amp; Institutional Service
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-indigo-200 text-xs sm:text-sm font-bold text-indigo-800 hover:bg-indigo-600 hover:text-white transition-all shadow-xs w-fit"
            >
              <span>Full Career Timeline</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
            {EXPERIENCE_LIST.map((exp, idx) => {
              const theme = HOME_EXPERIENCE_THEMES[idx % HOME_EXPERIENCE_THEMES.length];
              return (
                <div
                  key={exp.id}
                  className={`relative overflow-hidden rounded-2xl border p-3 sm:p-6 pt-4 sm:pt-7 shadow-md hover:shadow-xl transition-all flex flex-col justify-between min-w-0 ${theme.card}`}
                >
                  <div className={`absolute top-0 inset-x-0 h-1.5 ${theme.topBar}`} />
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                      <span
                        className={`text-[9px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border shadow-2xs ${
                          exp.status === 'Current'
                            ? theme.activeBadge
                            : 'bg-slate-800 text-white border-transparent'
                        }`}
                      >
                        {exp.status}
                      </span>
                      <span className="text-[9px] sm:text-xs font-semibold text-slate-800 bg-white/90 border border-slate-300/80 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full truncate max-w-full">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="font-serif text-xs sm:text-xl font-bold text-slate-900 mb-1 leading-snug break-words">
                      {exp.role}
                    </h3>
                    <p className={`text-[11px] sm:text-sm font-bold mb-1 leading-snug ${theme.institution}`}>
                      {exp.institution}
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-600 mb-2 sm:mb-4 leading-snug">
                      {exp.location}
                    </p>
                    <p className="text-[11px] sm:text-sm text-slate-700 leading-relaxed mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-none">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs text-slate-600 font-medium break-words">
                    <span>{exp.referenceNote}</span>
                    {HOME_EXP_DOC_IDS[exp.id] && (
                      <Link
                        href={`/credentials?doc=${HOME_EXP_DOC_IDS[exp.id]}#document-viewer`}
                        className={`inline-flex items-center gap-1 font-bold hover:underline shrink-0 ${theme.institution}`}
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DOCTORAL DISSERTATION SPOTLIGHT — Vibrant Amethyst, Fuchsia & Rose */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-fuchsia-100 via-purple-100/80 to-rose-100 border-y-2 border-purple-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-purple-950 via-fuchsia-950 to-rose-950 text-white p-4 sm:p-10 lg:p-12 shadow-2xl border-2 border-amber-400/45">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-8 space-y-3 sm:space-y-4">
                <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-sm">
                  <ScrollText className="w-3.5 h-3.5" />
                  Doctoral Research Spotlight
                </span>
                <h2 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug">
                  &ldquo;{doctoralWork.title}&rdquo;
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-amber-300">
                  {doctoralWork.institution} • {doctoralWork.year}
                </p>
                <p className="text-xs sm:text-base text-purple-100 leading-relaxed">
                  {doctoralWork.abstract}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-2">
                  {doctoralWork.keyTopics.map((topic, idx) => {
                    const topicTheme = DOCTORAL_TOPIC_THEMES[idx % DOCTORAL_TOPIC_THEMES.length];
                    return (
                      <div
                        key={topic}
                        className={`flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-sm border rounded-xl p-2.5 sm:px-3.5 sm:py-2.5 ${topicTheme}`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 mt-0.5 shrink-0" />
                        <span className="leading-snug">{topic}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 items-stretch">
                <div className="w-full rounded-2xl bg-gradient-to-br from-white/15 to-amber-400/15 border border-amber-300/35 p-3.5 sm:p-5 space-y-1.5 backdrop-blur-xs">
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-amber-300 font-bold block">
                    Degree Distinction
                  </span>
                  <p className="font-serif text-sm sm:text-xl font-bold text-white">Ph.D. Islamic Studies</p>
                  <p className="text-[10px] sm:text-xs text-pink-200 leading-snug">{doctoralWork.outcome}</p>
                </div>
                <Link
                  href="/research"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-all text-center"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>View Research &amp; Theses</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. PUBLISHED RESEARCH ARTICLES — Direct Inline PDF Reader Showcase */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-emerald-100/80 via-teal-50 to-cyan-100/75 border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 sm:mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                <BookOpenCheck className="w-3.5 h-3.5" />
                Peer-Reviewed Journal Publications ({PUBLISHED_ARTICLES.length})
              </span>
              <h2 className="font-serif text-xl sm:text-4xl font-bold text-slate-900">
                Published Research Articles — Read Full PDFs Online
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 border border-emerald-300 text-xs sm:text-sm font-bold text-emerald-900 hover:bg-emerald-700 hover:text-white transition-all shadow-xs w-fit"
            >
              <span>Open Live PDF Reader</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
            {PUBLISHED_ARTICLES.map((article, idx) => {
              const theme = HOME_EXPERIENCE_THEMES[idx % HOME_EXPERIENCE_THEMES.length];
              return (
                <div
                  key={article.id}
                  className={`relative overflow-hidden rounded-2xl border-2 p-4 sm:p-6 pt-5 sm:pt-7 shadow-md hover:shadow-xl transition-all flex flex-col justify-between min-w-0 ${theme.card}`}
                >
                  <div className={`absolute top-0 inset-x-0 h-1.5 ${theme.topBar}`} />
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                      <span
                        className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-2xs ${theme.activeBadge}`}
                      >
                        {article.journalShort} • {article.publishedDate}
                      </span>
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-700 bg-white/90 border border-slate-300/80 px-2.5 py-0.5 rounded-full">
                        {article.pageCount} Pages • {article.category}
                      </span>
                    </div>

                    <p
                      dir="rtl"
                      lang="ur"
                      className="text-sm sm:text-base font-bold text-slate-900 text-right leading-relaxed bg-white/80 border border-slate-200/80 rounded-xl px-3 py-1.5 mb-2 line-clamp-2"
                    >
                      {article.urduTitle}
                    </p>

                    <h3 className="font-serif text-sm sm:text-xl font-bold text-slate-950 mb-1.5 leading-snug">
                      {article.title}
                    </h3>

                    <p className={`text-[11px] sm:text-xs font-bold mb-2 ${theme.institution}`}>
                      {article.journal} • {article.volumeIssue}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-3 mb-4">
                      {article.abstract}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-600 truncate">
                      {article.recognition}
                    </span>
                    <Link
                      href={`/articles?article=${article.slug}#pdf-reader`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-bold shadow-sm transition-all shrink-0"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5" />
                      <span>Read Full PDF</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EDUCATION OVERVIEW — Warm Sunlit Amber & Six Jewel Cards */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-amber-100/85 via-orange-50 to-rose-100/65 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 sm:mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-amber-500 to-orange-600 px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                <GraduationCap className="w-3.5 h-3.5" />
                Academic Qualifications
              </span>
              <h2 className="font-serif text-xl sm:text-4xl font-bold text-slate-900">
                Degrees, Pedagogy &amp; Classical Sanads
              </h2>
            </div>
            <Link
              href="/education"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-amber-300 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-600 hover:text-white transition-all shadow-xs w-fit"
            >
              <span>Complete Education &amp; Transcripts</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
            {EDUCATION_TIMELINE.slice(0, 6).map((edu, idx) => {
              const cardTheme = HOME_EDU_CARD_THEMES[idx % HOME_EDU_CARD_THEMES.length];
              return (
                <div
                  key={edu.id}
                  className={`relative overflow-hidden rounded-2xl border p-3 sm:p-5 pt-4 sm:pt-6 hover:shadow-lg transition-all flex flex-col justify-between min-w-0 shadow-sm ${cardTheme.card}`}
                >
                  <div className={`absolute top-0 inset-x-0 h-1.5 ${cardTheme.topBar}`} />
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-2 sm:mb-3">
                      <span
                        className={`text-[9px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${cardTheme.badge}`}
                      >
                        {edu.category}
                      </span>
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-600 truncate max-w-full">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="font-serif text-xs sm:text-lg font-bold text-slate-900 mb-1 sm:mb-1.5 leading-snug break-words">
                      {edu.degree}
                    </h3>
                    <p
                      className={`text-[10px] sm:text-sm font-semibold mb-1.5 leading-snug line-clamp-2 sm:line-clamp-none ${cardTheme.institution}`}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  <div className="pt-2.5 mt-2 sm:mt-3 border-t border-slate-200/70 space-y-1">
                    <p className="text-[10px] sm:text-xs font-bold text-slate-900 leading-snug">{edu.score}</p>
                    <p className={`text-[10px] sm:text-xs font-semibold leading-snug ${cardTheme.highlight}`}>
                      {edu.highlight}
                    </p>
                    {HOME_EDU_DOC_IDS[edu.id] && (
                      <Link
                        href={`/credentials?doc=${HOME_EDU_DOC_IDS[edu.id]}#document-viewer`}
                        className={`inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold pt-0.5 hover:underline ${cardTheme.institution}`}
                      >
                        <FileCheck2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span>Inspect Scan</span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5B. ALL 22 VERIFIED OFFICIAL DOCUMENTS — Complete Public Archive Showcase */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-slate-100 via-indigo-50/70 to-amber-50/75 border-b border-indigo-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                <FileCheck2 className="w-3.5 h-3.5" />
                Complete Verified Archive • {CREDENTIAL_GALLERY.length} Official Scans
              </span>
              <h2 className="font-serif text-xl sm:text-4xl font-bold text-slate-900">
                All {CREDENTIAL_GALLERY.length} Verified Degrees, Transcripts, Sanads &amp; Service Certificates
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                Click any document below to open it full-screen inside the live interactive document viewer. Personal CNIC scans are excluded and CNIC numbers on service letters are masked for privacy.
              </p>
            </div>
            <Link
              href="/credentials#document-viewer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-slate-900 to-indigo-900 hover:from-slate-800 hover:to-indigo-800 text-white text-xs sm:text-sm font-bold shadow-md transition-all w-fit shrink-0"
            >
              <Maximize2 className="w-4 h-4 text-amber-300" />
              <span>Open Live Document Viewer</span>
            </Link>
          </div>

          <div className="rounded-xl bg-sky-100/90 border border-sky-300 px-3.5 py-2.5 mb-5 flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-sky-950">
            <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
            <span>
              8 University Degrees &amp; Transcripts • 17 Islamic Sanads, Mufti &amp; Boards • 7 Official Verifications • 8 Experience &amp; Courses — Personal IDs Protected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {CREDENTIAL_GALLERY.map((doc, idx) => {
              const docStyle =
                HOME_DOC_CATEGORY_STYLES[doc.category] ??
                HOME_DOC_CATEGORY_STYLES['University Degrees & Transcripts'];
              return (
                <Link
                  key={doc.id}
                  href={`/credentials?doc=${doc.id}#document-viewer`}
                  className={`group rounded-2xl border-2 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col min-w-0 ${docStyle.border}`}
                >
                  <div className="relative w-full aspect-[4/3] bg-slate-900 overflow-hidden">
                    <Image
                      src={doc.image}
                      alt={doc.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 280px"
                      className="object-contain p-1.5 group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between gap-1 pointer-events-none">
                      <span
                        className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm truncate ${docStyle.badge}`}
                      >
                        #{idx + 1} • {docStyle.shortLabel}
                      </span>
                      <span className="p-1 rounded-md bg-black/65 text-white border border-white/25 shrink-0">
                        <Maximize2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] sm:text-[11px] font-bold text-slate-500 block">
                        {doc.year}
                      </span>
                      <h3 className="font-serif text-[11px] sm:text-sm font-bold text-slate-950 leading-snug mt-0.5 line-clamp-2 group-hover:text-indigo-800 transition-colors">
                        {doc.title}
                      </h3>
                      <p className={`text-[10px] sm:text-[11px] font-semibold mt-0.5 line-clamp-1 ${docStyle.issuer}`}>
                        {doc.issuer}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-slate-700 group-hover:text-indigo-700 mt-2 pt-1.5 border-t border-slate-200/70">
                      <span>Inspect Full Scan</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INVITATION / CONTACT CTA — Ocean Teal, Cyan & Electric Violet */}
      <section className="py-8 sm:py-14 bg-gradient-to-br from-teal-100 via-cyan-100/80 to-sky-100 border-t border-teal-200">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-teal-900 via-cyan-900 to-blue-950 text-white p-5 sm:p-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border-2 border-cyan-300/40">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-cyan-200">
                <Award className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Academic Collaboration, Research Guidance &amp; Invited Lectures</span>
              </div>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-white">
                Connect with Dr. Farooq Ali
              </h2>
              <p className="text-xs sm:text-sm text-cyan-100/95 leading-relaxed">
                Available for university guest lectures, thesis supervision, Seerah conferences, faculty advisory, and curriculum consultation.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 w-full md:w-auto shrink-0">
              <Link
                href="/contact"
                className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-all text-center"
              >
                Send Inquiry
              </Link>
              <Link
                href="/credentials"
                className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-400 hover:to-purple-500 text-white border border-fuchsia-300/40 font-semibold text-xs sm:text-sm shadow-lg transition-all text-center"
              >
                All {CREDENTIAL_GALLERY.length} Documents
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
