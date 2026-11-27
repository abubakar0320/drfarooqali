import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  Mail,
  MapPin,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import {
  AFFILIATIONS,
  EDUCATION_TIMELINE,
  EXPERIENCE_LIST,
  HERO_HIGHLIGHTS,
  PROFESSOR_PROFILE,
  RESEARCH_HIGHLIGHTS,
} from '@/data/profileData';

export default function HomePage() {
  const doctoralWork = RESEARCH_HIGHLIGHTS[0];

  return (
    <div className="bg-white text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-14 sm:py-20 lg:py-24">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.2), transparent 45%), radial-gradient(circle at 15% 80%, rgba(16, 185, 129, 0.25), transparent 50%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Identity Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Assistant Professor • Islamic Studies • HEC-Recognized Scholar</span>
              </div>

              <div>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15] mb-3">
                  Dr. Farooq Ali
                </h1>
                <p className="text-base sm:text-xl font-semibold text-amber-300">
                  Dr. Peer Abu Ahmad Farooq Ali Rabbani
                </p>
              </div>

              <p className="text-sm sm:text-base text-emerald-100/90 font-medium leading-relaxed">
                {PROFESSOR_PROFILE.subtitle}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {PROFESSOR_PROFILE.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-lg transition-all"
                >
                  <span>Explore Academic Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-all"
                >
                  <FileCheck2 className="w-4 h-4 text-emerald-300" />
                  <span>View Verified Degrees</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-800/70 hover:bg-emerald-700 text-emerald-50 border border-emerald-500/40 font-semibold text-sm transition-all"
                >
                  <Mail className="w-4 h-4 text-amber-300" />
                  <span>Contact</span>
                </Link>
              </div>

              {/* Metric Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15">
                {HERO_HIGHLIGHTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-3 backdrop-blur-xs"
                  >
                    <span className="block font-serif text-lg sm:text-xl font-bold text-amber-300">
                      {stat.value}
                    </span>
                    <span className="block text-[11px] sm:text-xs text-slate-300 mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Portrait Card */}
            <div className="lg:col-span-5">
              <div className="max-w-md mx-auto bg-white/10 border border-amber-400/30 rounded-3xl p-4 sm:p-5 backdrop-blur-md shadow-2xl">
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-inner">
                  <Image
                    src={PROFESSOR_PROFILE.portraitImage}
                    alt={PROFESSOR_PROFILE.fullName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-slate-950/85 backdrop-blur-md text-white rounded-xl p-3 border border-amber-400/30">
                    <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                      Current Academic Appointment
                    </span>
                    <span className="text-xs sm:text-sm font-semibold block mt-0.5">
                      Assistant Professor • NCBA&amp;E DHA Campus Lahore
                    </span>
                    <span className="text-[11px] text-emerald-300 inline-flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      Lahore &amp; Manawala, Punjab, Pakistan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL AFFILIATIONS STRIP */}
      <section className="bg-slate-50 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AFFILIATIONS.map((aff) => (
              <div
                key={aff.name}
                className="bg-white rounded-xl border border-slate-200/90 px-4 py-3.5 shadow-2xs flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800 shrink-0 mt-0.5">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{aff.name}</h2>
                  <p className="text-xs text-emerald-800 font-medium mt-0.5">{aff.role}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{aff.since}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED ACADEMIC & LEADERSHIP POSITIONS */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                Academic Appointments &amp; Leadership
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900">
                Teaching Experience &amp; Institutional Service
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-amber-700 transition-colors"
            >
              <span>Full Career Timeline</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE_LIST.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                        exp.status === 'Current'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {exp.status}
                    </span>
                    <span className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 mb-1">{exp.role}</h3>
                  <p className="text-sm font-semibold text-emerald-800 mb-1">{exp.institution}</p>
                  <p className="text-xs text-slate-500 mb-4">{exp.location}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{exp.summary}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{exp.referenceNote}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DOCTORAL DISSERTATION SPOTLIGHT */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-slate-50 to-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white p-7 sm:p-10 lg:p-12 shadow-xl border border-emerald-800/60">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  <ScrollText className="w-3.5 h-3.5" />
                  Doctoral Research Spotlight
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug">
                  &ldquo;{doctoralWork.title}&rdquo;
                </h2>
                <p className="text-sm font-semibold text-emerald-300">
                  {doctoralWork.institution} • {doctoralWork.year}
                </p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {doctoralWork.abstract}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {doctoralWork.keyTopics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4 lg:items-end">
                <div className="w-full rounded-2xl bg-white/10 border border-white/15 p-5 space-y-2 backdrop-blur-xs">
                  <span className="text-xs uppercase tracking-wider text-amber-300 font-bold block">
                    Degree Distinction
                  </span>
                  <p className="font-serif text-xl font-bold text-white">Ph.D. Islamic Studies</p>
                  <p className="text-xs text-emerald-200">{doctoralWork.outcome}</p>
                </div>
                <Link
                  href="/research"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-lg transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View Research &amp; Theses</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDUCATION OVERVIEW */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">
                <GraduationCap className="w-3.5 h-3.5" />
                Academic Qualifications
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900">
                Degrees, Pedagogy &amp; Classical Sanads
              </h2>
            </div>
            <Link
              href="/education"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-amber-700 transition-colors"
            >
              <span>Complete Education &amp; Transcripts</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EDUCATION_TIMELINE.slice(0, 6).map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-slate-200 p-5 bg-slate-50/60 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                      {edu.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{edu.period}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-900 mb-1.5 leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-800 mb-2">
                    {edu.institution}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-200/80 space-y-1">
                  <p className="text-xs font-bold text-slate-800">{edu.score}</p>
                  <p className="text-xs text-amber-800 font-medium">{edu.highlight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INVITATION / CONTACT CTA */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-950 text-white p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-amber-400/30">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Award className="w-4 h-4" />
                <span>Academic Collaboration, Research Guidance &amp; Invited Lectures</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Connect with Dr. Farooq Ali
              </h2>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Available for university guest lectures, thesis supervision, Seerah conferences, faculty advisory, and curriculum consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow-md transition-colors"
              >
                Send Inquiry
              </Link>
              <Link
                href="/credentials"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-colors"
              >
                Certificates
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
