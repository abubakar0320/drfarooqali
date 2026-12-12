import React from 'react';
import Link from 'next/link';
import { GraduationCap, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { AFFILIATIONS, PROFESSOR_PROFILE } from '@/data/profileData';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-950 via-indigo-950 to-teal-950 text-slate-200 mt-auto shadow-2xl print:hidden">
      <div
        className="h-1.5 w-full"
        style={{
          backgroundImage:
            'linear-gradient(to right, #34d399, #22d3ee, #a78bfa, #fbbf24, #f43f5e)',
        }}
      />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 pb-8 sm:pb-10 border-b border-white/15">
          {/* Column 1: Identity */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center text-slate-950 shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {PROFESSOR_PROFILE.shortName}
                </span>
                <span className="block text-[11px] font-semibold text-cyan-300">
                  Ph.D. Islamic Studies (GCUF)
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Academic portfolio documenting verified doctoral research, university teaching, educational pedagogy, and classical Islamic scholarship.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white pb-1.5">Portfolio Sections</h3>
            <span className="h-[3px] w-14 sm:w-16 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 block mb-3 sm:mb-4" />
            <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-sm">
              {[
                { label: 'Home Overview', href: '/' },
                { label: 'Academic Biography', href: '/about' },
                { label: 'Degrees & Sanads', href: '/education' },
                { label: 'Teaching & Leadership', href: '/experience' },
                { label: 'Ph.D. & M.Phil. Research', href: '/research' },
                { label: 'Published Articles (PDFs)', href: '/articles' },
                { label: 'All 40 Verified Documents', href: '/credentials' },
                { label: 'Dr. Farooq Ali Private Vault', href: '/dashboard' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-amber-300 font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academic Affiliations */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white pb-1.5">Institutional Affiliations</h3>
            <span className="h-[3px] w-14 sm:w-16 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 block mb-3 sm:mb-4" />
            <ul className="space-y-2 sm:space-y-2.5 text-[11px] sm:text-xs">
              {AFFILIATIONS.map((aff) => (
                <li key={aff.name} className="leading-snug">
                  <span className="font-semibold text-white block">{aff.name}</span>
                  <span className="text-teal-200/80">{aff.role}</span>
                </li>
              ))}
              <li>
                <a
                  href={PROFESSOR_PROFILE.jamiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-300 hover:text-amber-300 font-semibold mt-1 break-all transition-colors"
                >
                  <span>jamiashererabbani.com</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xs sm:text-sm font-bold text-white pb-1.5">Academic Contact</h3>
            <span className="h-[3px] w-14 sm:w-16 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 block mb-3 sm:mb-4" />
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 text-[11px] sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <a
                  href={PROFESSOR_PROFILE.phoneHref}
                  className="hover:text-emerald-300 font-semibold text-white mt-0.5"
                >
                  {PROFESSOR_PROFILE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <a
                  href={`mailto:${PROFESSOR_PROFILE.email}`}
                  className="hover:text-sky-300 break-all mt-0.5"
                >
                  {PROFESSOR_PROFILE.email}
                </a>
              </li>
              <li className="col-span-2 lg:col-span-1 flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-rose-500/20 border border-rose-400/30 text-rose-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="mt-0.5">{PROFESSOR_PROFILE.locations}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Dr. Farooq Ali. All academic records verified from official credentials.</p>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 font-semibold text-amber-300">
            Islamic Studies • Research • Higher Education
          </span>
        </div>
      </div>
    </footer>
  );
}
