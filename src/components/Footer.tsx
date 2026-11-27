import React from 'react';
import Link from 'next/link';
import { GraduationCap, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { AFFILIATIONS, PROFESSOR_PROFILE } from '@/data/profileData';

export default function Footer() {
  return (
    <footer
      className="bg-white text-slate-700 mt-auto border-t-4 border-transparent shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.06)] print:hidden"
      style={{ borderImage: 'linear-gradient(to right, #059669, #0d9488, #d97706) 1' }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 pb-8 sm:pb-10 border-b border-slate-200">
          {/* Column 1: Identity */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-900 flex items-center justify-center text-amber-300 shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-serif text-lg font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors">
                  {PROFESSOR_PROFILE.shortName}
                </span>
                <span className="block text-[11px] font-semibold text-slate-500">
                  Ph.D. Islamic Studies (GCUF)
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Academic portfolio documenting verified doctoral research, university teaching, educational pedagogy, and classical Islamic scholarship.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 pb-1.5">Portfolio Sections</h3>
            <span className="h-[3px] w-14 sm:w-16 rounded-full bg-emerald-600 block mb-3 sm:mb-4" />
            <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-sm">
              {[
                { label: 'Home Overview', href: '/' },
                { label: 'Academic Biography', href: '/about' },
                { label: 'Degrees & Sanads', href: '/education' },
                { label: 'Teaching & Leadership', href: '/experience' },
                { label: 'Ph.D. & M.Phil. Research', href: '/research' },
                { label: 'Verified Credentials Gallery', href: '/credentials' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-emerald-800 font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academic Affiliations */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 pb-1.5">Institutional Affiliations</h3>
            <span className="h-[3px] w-14 sm:w-16 rounded-full bg-teal-600 block mb-3 sm:mb-4" />
            <ul className="space-y-2 sm:space-y-2.5 text-[11px] sm:text-xs">
              {AFFILIATIONS.map((aff) => (
                <li key={aff.name} className="leading-snug">
                  <span className="font-semibold text-slate-800 block">{aff.name}</span>
                  <span className="text-slate-500">{aff.role}</span>
                </li>
              ))}
              <li>
                <a
                  href={PROFESSOR_PROFILE.jamiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold mt-1 break-all"
                >
                  <span>jamiashererabbani.com</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 pb-1.5">Academic Contact</h3>
            <span className="h-[3px] w-14 sm:w-16 rounded-full bg-amber-500 block mb-3 sm:mb-4" />
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 text-[11px] sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                <a
                  href={PROFESSOR_PROFILE.phoneHref}
                  className="hover:text-emerald-800 font-semibold text-slate-800"
                >
                  {PROFESSOR_PROFILE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <a
                  href={`mailto:${PROFESSOR_PROFILE.email}`}
                  className="hover:text-emerald-800 break-all"
                >
                  {PROFESSOR_PROFILE.email}
                </a>
              </li>
              <li className="col-span-2 lg:col-span-1 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                <span>{PROFESSOR_PROFILE.locations}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Dr. Farooq Ali. All academic records verified from official credentials.</p>
          <p className="font-medium text-emerald-800">Islamic Studies • Research • Higher Education</p>
        </div>
      </div>
    </footer>
  );
}
