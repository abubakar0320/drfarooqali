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
  'Curriculum Design & Pedagogy (M.Ed./B.Ed.)',
];

const LANGUAGES_LIST = [
  { name: 'Urdu', level: 'Native / Scholarly Rhetoric & Academic Writing' },
  { name: 'Arabic', level: 'Classical & Literary Mastery (Fazil Arabic & Almia)' },
  { name: 'English', level: 'Academic Instruction & Postgraduate Research (NUML)' },
  { name: 'Persian (Farsi)', level: 'Classical Reading & Literature (B.A. Elective: 85/100)' },
];

const COMPETENCY_THEMES = [
  { box: 'bg-emerald-50/90 border-emerald-200', icon: 'text-emerald-600' },
  { box: 'bg-sky-50/90 border-sky-200', icon: 'text-sky-600' },
  { box: 'bg-violet-50/90 border-violet-200', icon: 'text-violet-600' },
  { box: 'bg-amber-50/90 border-amber-200', icon: 'text-amber-600' },
  { box: 'bg-rose-50/90 border-rose-200', icon: 'text-rose-600' },
  { box: 'bg-teal-50/90 border-teal-200', icon: 'text-teal-600' },
];

const DOMAIN_THEMES = [
  {
    card: 'bg-gradient-to-br from-emerald-100/90 via-white to-teal-50 border-emerald-300',
    title: 'text-emerald-950',
    icon: 'text-emerald-700',
  },
  {
    card: 'bg-gradient-to-br from-sky-100/90 via-white to-blue-50 border-sky-300',
    title: 'text-sky-950',
    icon: 'text-sky-700',
  },
  {
    card: 'bg-gradient-to-br from-purple-100/90 via-white to-fuchsia-50 border-purple-300',
    title: 'text-purple-950',
    icon: 'text-purple-700',
  },
  {
    card: 'bg-gradient-to-br from-amber-100/90 via-white to-orange-50 border-amber-300',
    title: 'text-amber-950',
    icon: 'text-amber-700',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-sky-50 via-purple-50/40 to-rose-50/50 pb-12 sm:pb-16">
      {/* Page Hero — Vivid Sapphire, Indigo & Cyan */}
      <section className="bg-gradient-to-br from-blue-950 via-indigo-900 to-cyan-900 text-white py-8 sm:py-14 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-cyan-300 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">About</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
            Academic Biography
          </h1>
          <p className="text-xs sm:text-base text-cyan-100/95 max-w-3xl leading-relaxed">
            A scholarly journey uniting Hifz-ul-Quran and classical Dars-e-Nizami mastery with doctoral research in Islamic Studies and formal university pedagogy.
          </p>
        </div>
      </section>

      {/* Profile Overview */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          {/* Portrait & Quick Facts — Rich Teal & Cyan Card */}
          <div className="lg:col-span-4 bg-gradient-to-b from-teal-100/90 via-cyan-50/70 to-white rounded-2xl sm:rounded-3xl border-2 border-teal-300 p-4 sm:p-5 shadow-lg">
            <div className="relative w-full max-w-[230px] sm:max-w-xs lg:max-w-none mx-auto aspect-[3/4] rounded-2xl overflow-hidden bg-white border-2 border-teal-200 mb-4 sm:mb-5 shadow-sm">
              <Image
                src={PROFESSOR_PROFILE.portraitImage}
                alt={PROFESSOR_PROFILE.fullName}
                fill
                sizes="(max-width: 1024px) 75vw, 360px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center lg:text-left">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
                {PROFESSOR_PROFILE.shortName}
              </h2>
              <p className="text-xs font-bold text-teal-800 mt-1 mb-4">
                {PROFESSOR_PROFILE.primaryTitle}
              </p>
            </div>
            <dl className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5 text-[11px] sm:text-xs border-t border-teal-200 pt-3 sm:pt-4">
              <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl flex flex-col lg:flex-row lg:justify-between gap-0.5 lg:gap-2">
                <dt className="text-emerald-800 font-semibold">Father&apos;s Name:</dt>
                <dd className="text-slate-900 font-bold">{PROFESSOR_PROFILE.fatherName}</dd>
              </div>
              <div className="bg-indigo-50 border border-indigo-200 p-2.5 rounded-xl flex flex-col lg:flex-row lg:justify-between gap-0.5 lg:gap-2">
                <dt className="text-indigo-800 font-semibold">Highest Degree:</dt>
                <dd className="text-slate-900 font-bold">Ph.D. Islamic Studies (GCUF)</dd>
              </div>
              <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl flex flex-col lg:flex-row lg:justify-between gap-0.5 lg:gap-2">
                <dt className="text-amber-800 font-semibold">University Role:</dt>
                <dd className="text-slate-900 font-bold">Assistant Professor (NCBA&amp;E)</dd>
              </div>
              <div className="bg-rose-50 border border-rose-200 p-2.5 rounded-xl flex flex-col lg:flex-row lg:justify-between gap-0.5 lg:gap-2">
                <dt className="text-rose-800 font-semibold">Seminary Role:</dt>
                <dd className="text-slate-900 font-bold">Principal, Jamia Sher-e-Rabbani</dd>
              </div>
            </dl>
          </div>

          {/* Narrative Biography — Warm Amber & Sunlit Orange */}
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            <div className="bg-gradient-to-br from-amber-100/80 via-orange-50/60 to-yellow-50/70 rounded-2xl sm:rounded-3xl border-2 border-amber-300 p-4 sm:p-8 shadow-lg space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1 rounded-full shadow-sm">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Scholarly Foundation</span>
              </div>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-slate-900">
                Uniting Classical Seminaries with University Research
              </h2>
              <p className="text-xs sm:text-base text-slate-800 leading-relaxed">
                Dr. Farooq Ali, son of Muhammad Yousaf, began his academic journey in Manawala (District Sheikhupura) before completing Hifz-ul-Quran and Tajweed-o-Qira’at at Dar-ul-Uloom Muhammadia Ghousia, Data Nagar, Badami Bagh, Lahore (2003–2005). He pursued intensive classical Dars-e-Nizami scholarship, earning Shahadat-ul-Almia fil Uloom-ul-Arabia wal Islamia with top distinction (Al-Mumtaz) from Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan in 2006 and First Division (including 70/100 in his Almia research thesis) from Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif in 2009—formally recognized by the Higher Education Commission (HEC) as equivalent to M.A. in Arabic &amp; Islamic Studies.
              </p>
              <p className="text-xs sm:text-base text-slate-800 leading-relaxed">
                Expanding into modern university research and educational leadership, he completed his Bachelor of Arts in First Division from the University of the Punjab (2007), B.Ed. (2010) and M.Ed. in Teacher Education (2012) from Allama Iqbal Open University, M.Phil. in Islamic Studies at Minhaj University Lahore with 3.56 CGPA and GPA 4.00 in Thesis/Viva Voce (2014), and earned his Ph.D. in Islamic Studies from Government College University Faisalabad (CGPA 3.28 / 4.00, 2014–2017 session, declared 2020) examining Prophetic biography narrations in Imam al-Hakim’s al-Mustadrak.
              </p>
              <p className="text-xs sm:text-base text-slate-800 leading-relaxed">
                With over 17 years of continuous permanent service in public education since July 2009 alongside collegiate lecturing at MCMT Manawala, executive leadership as Principal of Jamia Sher-e-Rabbani since June 2022, and his current appointment as Assistant Professor in the Department of Islamic Studies at NCBA&amp;E DHA Campus Lahore since July 2023, Dr. Farooq Ali brings depth of primary Arabic sources together with contemporary academic pedagogy.
              </p>
            </div>

            {/* Teaching Philosophy & Competencies — Royal Violet & Fuchsia */}
            <div className="bg-gradient-to-br from-violet-100/85 via-purple-50/70 to-indigo-100/75 rounded-2xl sm:rounded-3xl border-2 border-violet-300 p-4 sm:p-8 shadow-lg">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-1 rounded-full shadow-sm mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Core Teaching &amp; Research Competencies</span>
              </div>
              <h3 className="font-serif text-lg sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4">
                Areas of Academic Specialization
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-5">
                {COMPETENCIES.map((item, idx) => {
                  const chip = COMPETENCY_THEMES[idx % COMPETENCY_THEMES.length];
                  return (
                    <div
                      key={item}
                      className={`flex items-start gap-1.5 sm:gap-2.5 border rounded-xl p-2.5 sm:p-3 text-[11px] sm:text-sm font-semibold text-slate-800 shadow-2xs ${chip.box}`}
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 ${chip.icon}`} />
                      <span className="leading-snug">{item}</span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-4 border-t border-violet-200">
                {RESEARCH_DOMAINS.slice(0, 4).map((domain, idx) => {
                  const theme = DOMAIN_THEMES[idx % DOMAIN_THEMES.length];
                  return (
                    <div key={domain.title} className={`p-3 sm:p-4 rounded-2xl border shadow-xs ${theme.card}`}>
                      <h4 className={`font-bold text-xs sm:text-sm mb-1 flex items-start gap-1.5 leading-snug ${theme.title}`}>
                        <BookOpen className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 ${theme.icon}`} />
                        <span>{domain.title}</span>
                      </h4>
                      <p className="text-[10px] sm:text-xs text-slate-700 leading-relaxed">{domain.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Languages (Vivid Rose/Pink) & Certifications (Vivid Emerald/Teal) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-gradient-to-br from-rose-100/85 via-pink-50/70 to-orange-50/60 rounded-2xl sm:rounded-3xl border-2 border-rose-300 p-4 sm:p-6 shadow-lg">
                <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-3 sm:mb-4 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-pink-600 text-white flex items-center justify-center shadow-sm shrink-0">
                    <Languages className="w-4 h-4" />
                  </span>
                  <span>Language Proficiencies</span>
                </h3>
                <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:gap-3">
                  {LANGUAGES_LIST.map((lang) => (
                    <li
                      key={lang.name}
                      className="bg-white/85 p-2.5 sm:p-3 rounded-xl border border-rose-200 shadow-2xs"
                    >
                      <span className="font-bold text-xs sm:text-sm text-rose-950 block">{lang.name}</span>
                      <span className="text-[10px] sm:text-xs text-slate-700 leading-snug block mt-0.5">
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-emerald-100/85 via-teal-50/70 to-cyan-50/60 rounded-2xl sm:rounded-3xl border-2 border-emerald-300 p-4 sm:p-6 shadow-lg">
                <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-3 sm:mb-4 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shadow-sm shrink-0">
                    <Award className="w-4 h-4" />
                  </span>
                  <span>Professional Certifications</span>
                </h3>
                <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:gap-3">
                  {CERTIFICATIONS.map((cert) => {
                    const certDocMap: Record<string, string> = {
                      'numl-english': 'gal-numl',
                      'chinese-language-pjcc': 'gal-chinese-lang',
                      'nts-test': 'gal-nts-result',
                      'computer-dcp': 'gal-computer',
                    };
                    const certDocId = certDocMap[cert.id] ?? 'gal-numl';
                    return (
                      <li
                        key={cert.id}
                        className="bg-white/85 p-2.5 sm:p-3 rounded-xl border border-emerald-200 shadow-2xs flex flex-col justify-between gap-1.5"
                      >
                        <div>
                          <span className="font-bold text-xs sm:text-sm text-slate-900 block leading-snug">
                            {cert.title}
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-emerald-800 block mt-0.5 leading-snug">
                            {cert.issuer}
                          </span>
                          <span className="text-[10px] text-slate-500 block mt-0.5">{cert.period}</span>
                        </div>
                        <Link
                          href={`/credentials?doc=${certDocId}#document-viewer`}
                          className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-emerald-700 hover:text-emerald-950 transition-colors"
                        >
                          <Award className="w-3 h-3" />
                          <span>Inspect Certificate Scan</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-sm mt-4 transition-all"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Inspect All 40 Verified Documents</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
