import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { EXPERIENCE_LIST } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'Experience & Teaching',
  description:
    'Academic teaching, university faculty service, seminary principalship, and 17+ years of educational leadership by Dr. Farooq Ali.',
};

const COURSES_TAUGHT = [
  'Islamic Studies (University Compulsory & Elective)',
  'Seerat-un-Nabi ﷺ & Early Islamic History',
  'Uloom-ul-Quran & Thematic Tafseer',
  'Uloom-ul-Hadith & Principles of Narration',
  'Comparative Religions & Theological Themes',
  'Islamic Jurisprudence & Human Rights Ethics',
  'Classical Arabic Literature & Grammar',
  'Teacher Education & Educational Psychology',
];

const EXP_THEMES = [
  {
    topBar: 'bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-500',
    card: 'bg-gradient-to-br from-indigo-100/85 via-white to-blue-100/65 border-2 border-indigo-300 hover:border-indigo-400',
    activeBadge: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-transparent',
    institution: 'text-indigo-900',
    respBox: 'bg-white/85 border-indigo-200',
    respIcon: 'text-indigo-600',
    link: 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700',
  },
  {
    topBar: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500',
    card: 'bg-gradient-to-br from-emerald-100/85 via-white to-teal-100/65 border-2 border-emerald-300 hover:border-emerald-400',
    activeBadge: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent',
    institution: 'text-emerald-900',
    respBox: 'bg-white/85 border-emerald-200',
    respIcon: 'text-emerald-600',
    link: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700',
  },
  {
    topBar: 'bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500',
    card: 'bg-gradient-to-br from-amber-100/85 via-white to-orange-100/65 border-2 border-amber-300 hover:border-amber-400',
    activeBadge: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-transparent',
    institution: 'text-amber-900',
    respBox: 'bg-white/85 border-amber-200',
    respIcon: 'text-amber-600',
    link: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700',
  },
  {
    topBar: 'bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500',
    card: 'bg-gradient-to-br from-rose-100/85 via-white to-pink-100/65 border-2 border-rose-300 hover:border-rose-400',
    activeBadge: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white border-transparent',
    institution: 'text-rose-900',
    respBox: 'bg-white/85 border-rose-200',
    respIcon: 'text-rose-600',
    link: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white hover:from-rose-700 hover:to-pink-700',
  },
];

const COURSE_TILE_THEMES = [
  'bg-gradient-to-br from-rose-200/80 to-pink-100 border-rose-300 text-rose-950',
  'bg-gradient-to-br from-purple-200/80 to-violet-100 border-purple-300 text-purple-950',
  'bg-gradient-to-br from-indigo-200/80 to-blue-100 border-indigo-300 text-indigo-950',
  'bg-gradient-to-br from-sky-200/80 to-cyan-100 border-sky-300 text-sky-950',
  'bg-gradient-to-br from-teal-200/80 to-emerald-100 border-teal-300 text-teal-950',
  'bg-gradient-to-br from-emerald-200/80 to-lime-100 border-emerald-300 text-emerald-950',
  'bg-gradient-to-br from-amber-200/80 to-yellow-100 border-amber-300 text-amber-950',
  'bg-gradient-to-br from-orange-200/80 to-red-100 border-orange-300 text-orange-950',
];

const EXPERIENCE_DOC_IDS: Record<string, string> = {
  'ncbae-lahore': 'gal-ncbae',
  'jamia-shere-rabbani': 'gal-jamia',
  'govt-high-school': 'gal-govt-school',
  'mcmt-manawala': 'gal-mcmt',
};

export default function ExperiencePage() {
  return (
    <div className="bg-gradient-to-b from-indigo-50/70 via-sky-50/50 to-rose-50/60 pb-12 sm:pb-16">
      {/* Banner — Deep Royal Indigo & Violet */}
      <section className="bg-gradient-to-br from-indigo-950 via-blue-900 to-violet-900 text-white py-8 sm:py-14 border-b-4 border-cyan-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-cyan-300 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Experience</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Academic Appointments &amp; Leadership
          </h1>
          <p className="text-xs sm:text-base text-indigo-100/95 max-w-3xl leading-relaxed">
            Over 17 years of continuous teaching and academic administration spanning university departments, Islamic seminaries, intermediate colleges, and public schools.
          </p>
        </div>
      </section>

      {/* Experience Timeline Cards — Bold Distinct Institutional Themes */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10 space-y-6">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
          {EXPERIENCE_LIST.map((exp, idx) => {
            const theme = EXP_THEMES[idx % EXP_THEMES.length];
            return (
              <article
                key={exp.id}
                className={`relative overflow-hidden rounded-2xl sm:rounded-3xl p-3 sm:p-6 pt-4 sm:pt-7 shadow-lg transition-all flex flex-col justify-between min-w-0 ${theme.card}`}
              >
                <div className={`absolute top-0 inset-x-0 h-2 ${theme.topBar}`} />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5 pb-2.5 border-b border-slate-200/70">
                    <span
                      className={`text-[9px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border shadow-2xs ${
                        exp.status === 'Current'
                          ? theme.activeBadge
                          : 'bg-slate-800 text-white border-transparent'
                      }`}
                    >
                      {exp.status}
                    </span>
                    <span className="text-[9px] sm:text-xs font-semibold text-slate-800 bg-white/90 border border-slate-300 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full truncate max-w-full">
                      {exp.period}
                    </span>
                  </div>

                  <h2 className="font-serif text-xs sm:text-2xl font-bold text-slate-900 leading-snug break-words">
                    {exp.role}
                  </h2>
                  <p className={`text-[10px] sm:text-sm font-bold mt-1 flex items-start gap-1 ${theme.institution}`}>
                    <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0" />
                    <span className="leading-snug">{exp.institution}</span>
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-600 mt-1 flex items-start gap-1">
                    <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-600 mt-0.5 shrink-0" />
                    <span className="leading-snug">{exp.location}</span>
                  </p>

                  <p className="text-[11px] sm:text-sm text-slate-700 leading-relaxed mt-3 mb-3 line-clamp-4 sm:line-clamp-none">
                    {exp.summary}
                  </p>

                  <div className="space-y-1.5 mb-3">
                    {exp.responsibilities.map((resp) => (
                      <div
                        key={resp}
                        className={`border rounded-lg p-2 sm:p-2.5 text-[10px] sm:text-xs text-slate-800 flex items-start gap-1.5 shadow-2xs ${theme.respBox}`}
                      >
                        <CheckCircle2 className={`w-3 h-3 sm:w-3.5 sm:h-3.5 mt-0.5 shrink-0 ${theme.respIcon}`} />
                        <span className="leading-snug">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70 space-y-2">
                  <div className="text-[9px] sm:text-xs text-slate-600 font-medium flex items-start gap-1 break-words">
                    <Briefcase className={`w-3 h-3 sm:w-3.5 sm:h-3.5 mt-0.5 shrink-0 ${theme.respIcon}`} />
                    <span>{exp.referenceNote}</span>
                  </div>
                  {exp.certificateImage && (
                    <Link
                      href={
                        EXPERIENCE_DOC_IDS[exp.id]
                          ? `/credentials?doc=${EXPERIENCE_DOC_IDS[exp.id]}#document-viewer`
                          : '/credentials'
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-bold shadow-xs transition-all ${theme.link}`}
                    >
                      <FileCheck2 className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Subjects & Curricular Coverage — Vibrant Rose & Purple + Saturated Rainbow Tiles */}
        <div className="bg-gradient-to-br from-rose-100/85 via-fuchsia-50/70 to-purple-100/80 rounded-2xl sm:rounded-3xl border-2 border-rose-300 p-4 sm:p-8 shadow-lg">
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900 mb-1.5 flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-purple-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span>Core Courses &amp; Subjects Instructed</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 mb-4 sm:mb-5">
            Instructional expertise grounded in university qualifications (Ph.D., M.Phil., M.Ed., B.Ed.) and classical Dars-e-Nizami training.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {COURSES_TAUGHT.map((course, idx) => (
              <div
                key={course}
                className={`rounded-xl border p-2.5 sm:px-3.5 sm:py-3 text-[11px] sm:text-sm font-bold leading-snug shadow-xs ${
                  COURSE_TILE_THEMES[idx % COURSE_TILE_THEMES.length]
                }`}
              >
                {course}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
