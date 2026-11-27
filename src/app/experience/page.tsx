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
  'Islamic Jurisprudence (Fiqh) & Human Rights Ethics',
  'Classical Arabic Literature & Grammar',
  'Teacher Education & Educational Psychology',
];

export default function ExperiencePage() {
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
            <span className="text-amber-300 font-semibold">Experience</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Academic Appointments &amp; Leadership
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            Over 17 years of continuous teaching and academic administration spanning university departments, Islamic seminaries, intermediate colleges, and public schools.
          </p>
        </div>
      </section>

      {/* Experience Timeline Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
        {EXPERIENCE_LIST.map((exp) => (
          <article
            key={exp.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm hover:border-emerald-300 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      exp.status === 'Current'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {exp.status}
                  </span>
                  <span className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                  {exp.role}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-emerald-800 mt-1 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>{exp.institution}</span>
                </p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>
                    {exp.location}
                    {exp.department ? ` • ${exp.department}` : ''}
                  </span>
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 shrink-0">
                <span className="font-bold text-slate-800 block">Verification Reference</span>
                <span>{exp.referenceNote}</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-5 mb-5">
              {exp.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {exp.responsibilities.map((resp) => (
                <div
                  key={resp}
                  className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>

            {exp.certificateImage && (
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-emerald-700" />
                  Verified service letter available in gallery
                </span>
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-amber-700"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>View Certificate</span>
                </Link>
              </div>
            )}
          </article>
        ))}

        {/* Subjects & Curricular Coverage */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-emerald-700" />
            <span>Core Courses &amp; Subjects Instructed</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-5">
            Instructional expertise grounded in university qualifications (Ph.D., M.Phil., M.Ed., B.Ed.) and classical Dars-e-Nizami training.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {COURSES_TAUGHT.map((course) => (
              <div
                key={course}
                className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-3 text-xs sm:text-sm font-semibold text-slate-800"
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
