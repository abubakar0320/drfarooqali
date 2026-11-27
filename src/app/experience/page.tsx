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

export default function ExperiencePage() {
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
            <span className="text-amber-300 font-semibold">Experience</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Academic Appointments &amp; Leadership
          </h1>
          <p className="text-xs sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            Over 17 years of continuous teaching and academic administration spanning university departments, Islamic seminaries, intermediate colleges, and public schools.
          </p>
        </div>
      </section>

      {/* Experience Timeline Cards (2-2 Grid on Mobile & Desktop) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10 space-y-6">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
          {EXPERIENCE_LIST.map((exp) => (
            <article
              key={exp.id}
              className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-3 sm:p-6 shadow-sm hover:border-emerald-300 transition-colors flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5 pb-2.5 border-b border-slate-100">
                  <span
                    className={`text-[9px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full border ${
                      exp.status === 'Current'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {exp.status}
                  </span>
                  <span className="text-[9px] sm:text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full truncate max-w-full">
                    {exp.period}
                  </span>
                </div>

                <h2 className="font-serif text-xs sm:text-2xl font-bold text-slate-900 leading-snug break-words">
                  {exp.role}
                </h2>
                <p className="text-[10px] sm:text-sm font-semibold text-emerald-800 mt-1 flex items-start gap-1">
                  <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0" />
                  <span className="leading-snug">{exp.institution}</span>
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-1 flex items-start gap-1">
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
                      className="bg-emerald-50/40 border border-emerald-100 rounded-lg p-2 sm:p-2.5 text-[10px] sm:text-xs text-slate-800 flex items-start gap-1.5"
                    >
                      <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                      <span className="leading-snug">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-100 space-y-1.5">
                <div className="text-[9px] sm:text-xs text-slate-500 flex items-start gap-1 break-words">
                  <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                  <span>{exp.referenceNote}</span>
                </div>
                {exp.certificateImage && (
                  <Link
                    href="/credentials"
                    className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-emerald-800 hover:text-amber-700"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Subjects & Curricular Coverage (2-2 Grid on Mobile, 4 on Desktop) */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm">
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900 mb-1.5 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 shrink-0" />
            <span>Core Courses &amp; Subjects Instructed</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5">
            Instructional expertise grounded in university qualifications (Ph.D., M.Phil., M.Ed., B.Ed.) and classical Dars-e-Nizami training.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {COURSES_TAUGHT.map((course) => (
              <div
                key={course}
                className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 sm:px-3.5 sm:py-3 text-[11px] sm:text-sm font-semibold text-slate-800 leading-snug"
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
