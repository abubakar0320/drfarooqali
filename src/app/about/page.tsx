import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Languages,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CERTIFICATIONS, PROFESSOR_PROFILE, RESEARCH_DOMAINS } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Academic biography, dual classical Dars-e-Nizami and modern university foundation, teaching philosophy, and language proficiencies of Dr. Farooq Ali.',
};

const COMPETENCIES = [
  'Seerat-un-Nabi ﷺ & Hadith Criticism',
  'Uloom-ul-Quran & Classical Tafseer',
  'Comparative Theology (Islam & Christianity)',
  'Tasawwuf, Ethics & Post-Modern Thought',
  'Islamic Jurisprudence & Human Rights Law',
  'Curriculum Design & University Teaching (M.Ed./B.Ed.)',
];

const LANGUAGES_LIST = [
  { name: 'Urdu', level: 'Native / Scholarly Rhetoric & Academic Writing' },
  { name: 'Arabic', level: 'Classical & Literary Mastery (Fazil Arabic & Shahadat-ul-Almia)' },
  { name: 'English', level: 'Academic Instruction & Postgraduate Research (NUML Certified)' },
  { name: 'Persian (Farsi)', level: 'Classical Reading & Literature (B.A. Honours Elective: 85/100)' },
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50/40 pb-16">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-12 sm:py-16 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-emerald-300 mb-4">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">About</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-3">
            Academic Biography
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 max-w-3xl leading-relaxed">
            A scholarly journey uniting Hifz-ul-Quran and classical Dars-e-Nizami mastery with doctoral research in Islamic Studies and formal university pedagogy.
          </p>
        </div>
      </section>

      {/* Profile Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait & Quick Facts */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 mb-5">
              <Image
                src={PROFESSOR_PROFILE.portraitImage}
                alt={PROFESSOR_PROFILE.fullName}
                fill
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-cover object-top"
              />
            </div>
            <h2 className="font-serif text-xl font-bold text-slate-900">
              {PROFESSOR_PROFILE.shortName}
            </h2>
            <p className="text-xs font-semibold text-emerald-800 mt-1 mb-4">
              {PROFESSOR_PROFILE.primaryTitle}
            </p>
            <dl className="space-y-2.5 text-xs border-t border-slate-100 pt-4">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 font-medium">Father&apos;s Name:</dt>
                <dd className="text-slate-900 font-semibold">{PROFESSOR_PROFILE.fatherName}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 font-medium">Highest Degree:</dt>
                <dd className="text-slate-900 font-semibold">Ph.D. Islamic Studies (GCUF)</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 font-medium">University Role:</dt>
                <dd className="text-slate-900 font-semibold">Assistant Professor (NCBA&amp;E)</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 font-medium">Seminary Role:</dt>
                <dd className="text-slate-900 font-semibold">Principal, Jamia Sher-e-Rabbani</dd>
              </div>
            </dl>
          </div>

          {/* Narrative Biography */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Scholarly Foundation</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                Uniting Classical Seminaries with University Research
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Dr. Farooq Ali, son of Muhammad Yousaf, began his academic journey in Manawala (District Sheikhupura) before completing Hifz-ul-Quran and Tajweed-o-Qira’at at Dar-ul-Uloom Muhammadia Ghousia, Data Nagar, Badami Bagh, Lahore (2003–2005). He pursued intensive classical Dars-e-Nizami scholarship, earning Shahadat-ul-Almia fil Uloom-ul-Arabia wal Islamia with top distinction (Al-Mumtaz) from Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan in 2006 and First Division (including 70/100 in his Almia research thesis) from Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif in 2009—formally recognized by the Higher Education Commission (HEC) as equivalent to M.A. in Arabic &amp; Islamic Studies.
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Expanding into modern university research and educational leadership, he completed his Bachelor of Arts in First Division from the University of the Punjab (2007), B.Ed. (2010) and M.Ed. in Teacher Education (2012) from Allama Iqbal Open University, M.Phil. in Islamic Studies at Minhaj University Lahore with 3.56 CGPA and GPA 4.00 in Thesis/Viva Voce (2014), and earned his Ph.D. in Islamic Studies from Government College University Faisalabad (CGPA 3.28 / 4.00, 2014–2017 session, declared 2020) examining Prophetic biography narrations in Imam al-Hakim’s al-Mustadrak.
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                With over 17 years of continuous permanent service in public education since July 2009 alongside collegiate lecturing at MCMT Manawala, executive leadership as Principal of Jamia Sher-e-Rabbani since June 2022, and his current appointment as Assistant Professor in the Department of Islamic Studies at NCBA&amp;E DHA Campus Lahore since July 2023, Dr. Farooq Ali brings depth of primary Arabic sources together with contemporary academic pedagogy.
              </p>
            </div>

            {/* Teaching Philosophy & Competencies */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Core Teaching &amp; Research Competencies</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Areas of Academic Specialization
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {COMPETENCIES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs sm:text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                {RESEARCH_DOMAINS.slice(0, 4).map((domain) => (
                  <div key={domain.title} className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-100">
                    <h4 className="font-bold text-sm text-emerald-950 mb-1 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" />
                      {domain.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{domain.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages & Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Languages className="w-5 h-5 text-emerald-700" />
                  <span>Language Proficiencies</span>
                </h3>
                <ul className="space-y-3">
                  {LANGUAGES_LIST.map((lang) => (
                    <li key={lang.name} className="border-b border-slate-100 last:border-0 pb-2.5 last:pb-0">
                      <span className="font-bold text-sm text-slate-900 block">{lang.name}</span>
                      <span className="text-xs text-slate-600">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-600" />
                  <span>Professional Certifications</span>
                </h3>
                <ul className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className="border-b border-slate-100 last:border-0 pb-2.5 last:pb-0">
                      <span className="font-bold text-sm text-slate-900 block">{cert.title}</span>
                      <span className="text-xs font-semibold text-emerald-800 block">{cert.issuer}</span>
                      <span className="text-xs text-slate-500">{cert.period}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-amber-700 mt-4"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Inspect Scanned Certificates</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
