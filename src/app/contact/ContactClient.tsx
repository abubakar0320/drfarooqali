'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Send,
} from 'lucide-react';
import { AFFILIATIONS, PROFESSOR_PROFILE } from '@/data/profileData';

export default function ContactClient() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('Invited Academic Lecture');
  const [message, setMessage] = useState('');

  const buildMailtoHref = () => {
    const body = `Assalamu Alaikum Dr. Farooq Ali,\n\nName: ${name || 'Not specified'}\nOrganization: ${
      organization || 'Not specified'
    }\nTopic: ${subject}\n\nMessage:\n${message || 'Academic inquiry.'}`;
    return `mailto:${PROFESSOR_PROFILE.email}?subject=${encodeURIComponent(
      `[Academic Inquiry] ${subject}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsappHref = () => {
    const text = `Assalamu Alaikum Dr. Farooq Ali,\nName: ${
      name || 'Academic Colleague'
    }\nOrganization: ${organization || 'N/A'}\nTopic: ${subject}\n\n${
      message || 'I would like to discuss an academic matter.'
    }`;
    return `https://wa.me/923144081516?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-gradient-to-b from-cyan-50/70 via-purple-50/40 to-amber-50/60 pb-12 sm:pb-16">
      {/* Banner — Deep Ocean Teal, Cyan & Blue */}
      <section className="bg-gradient-to-br from-teal-950 via-cyan-900 to-blue-950 text-white py-8 sm:py-14 border-b-4 border-amber-400 no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-cyan-300 mb-3">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">Contact</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-2xl sm:text-5xl font-bold text-white mb-2 sm:mb-3">
                Academic Contact &amp; Inquiries
              </h1>
              <p className="text-xs sm:text-base text-cyan-100/95 max-w-2xl leading-relaxed">
                Reach out for academic correspondence, Seerah conference invitations, postgraduate research consultation, or seminary admissions guidance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shrink-0 cursor-pointer transition-all w-full sm:w-auto"
            >
              <Printer className="w-4 h-4" />
              <span>Print Academic Profile</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6 sm:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
          {/* Left: Direct Channels (Sky-Cyan) & Campuses (Royal Purple-Fuchsia) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-gradient-to-br from-sky-100/85 via-white to-cyan-100/75 rounded-2xl sm:rounded-3xl border-2 border-sky-300 p-4 sm:p-6 shadow-lg space-y-3 sm:space-y-4">
              <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900">
                Direct Contact Channels
              </h2>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-4">
                <a
                  href={PROFESSOR_PROFILE.phoneHref}
                  className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-100/80 to-teal-50 border border-emerald-300 hover:border-emerald-400 transition-colors min-w-0 shadow-xs"
                >
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-emerald-900 block">
                      Phone / Call
                    </span>
                    <span className="text-xs sm:text-base font-bold text-slate-900 break-words">
                      {PROFESSOR_PROFILE.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={PROFESSOR_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-green-100/80 to-lime-50 border border-green-300 hover:border-green-400 transition-colors min-w-0 shadow-xs"
                >
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-green-900 block">
                      WhatsApp
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 break-words">
                      {PROFESSOR_PROFILE.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${PROFESSOR_PROFILE.email}`}
                  className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-indigo-100/80 to-blue-50 border border-indigo-300 hover:border-indigo-400 transition-colors min-w-0 shadow-xs"
                >
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-indigo-900 block">
                      Official Email
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold text-slate-900 break-all">
                      {PROFESSOR_PROFILE.email}
                    </span>
                  </div>
                </a>

                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-rose-100/80 to-pink-50 border border-rose-300 min-w-0 shadow-xs">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-rose-900 block">
                      Primary Locations
                    </span>
                    <span className="text-[10px] sm:text-sm text-slate-800 font-medium leading-snug block">
                      {PROFESSOR_PROFILE.locations}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-100/85 via-fuchsia-50/65 to-indigo-100/75 rounded-2xl sm:rounded-3xl border-2 border-purple-300 p-4 sm:p-6 shadow-lg space-y-3 sm:space-y-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white flex items-center justify-center shadow-sm shrink-0">
                  <Building2 className="w-4 h-4" />
                </span>
                <span>Institutional Offices</span>
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-[11px] sm:text-sm">
                {AFFILIATIONS.slice(0, 3).map((aff) => (
                  <li
                    key={aff.name}
                    className="bg-white/85 p-2.5 sm:p-3 rounded-xl border border-purple-200 shadow-2xs"
                  >
                    <span className="font-bold text-slate-900 block leading-snug">{aff.name}</span>
                    <span className="text-purple-800 font-semibold block mt-0.5 leading-snug">
                      {aff.role}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={PROFESSOR_PROFILE.jamiaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                <span>Visit Jamia Sher-e-Rabbani Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right: Structured Academic Inquiry Form — Warm Sunlit Amber & Rose */}
          <div className="lg:col-span-7 bg-gradient-to-br from-amber-100/80 via-orange-50/60 to-rose-50/65 rounded-2xl sm:rounded-3xl border-2 border-amber-300 p-4 sm:p-8 shadow-lg no-print">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-1.5">
              Compose an Academic Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mb-5">
              Fill out the fields below and dispatch your message directly via Email or WhatsApp without intermediary forms.
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                    Your Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Prof. / Dr. / Student"
                    className="w-full rounded-xl border border-amber-300/80 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
                  />
                </div>
                <div>
                  <label htmlFor="inq-org" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                    Institution
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="University / Org"
                    className="w-full rounded-xl border border-amber-300/80 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-subject" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                  Inquiry Purpose
                </label>
                <select
                  id="inq-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-amber-300/80 px-3 py-2.5 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
                >
                  <option value="Invited Academic Lecture">Invited Academic Lecture / Seminar</option>
                  <option value="Research & Thesis Consultation">Research &amp; Thesis Consultation</option>
                  <option value="Islamic Studies Faculty Correspondence">
                    Islamic Studies Faculty Correspondence
                  </option>
                  <option value="Jamia Sher-e-Rabbani Academic Guidance">
                    Jamia Sher-e-Rabbani Academic Guidance
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-msg" className="block text-[11px] sm:text-xs font-bold text-slate-800 mb-1">
                  Message Details
                </label>
                <textarea
                  id="inq-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your academic proposal, dates, or inquiry details..."
                  className="w-full rounded-xl border border-amber-300/80 bg-white px-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
                />
              </div>

              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 pt-1">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Send Email</span>
                </a>
                <a
                  href={buildWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
