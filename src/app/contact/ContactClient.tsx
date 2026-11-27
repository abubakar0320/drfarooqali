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
    <div className="bg-slate-50/40 pb-12 sm:pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-8 sm:py-14 border-b border-emerald-900 no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-emerald-300 mb-3">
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
              <p className="text-xs sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
                Reach out for academic correspondence, Seerah conference invitations, postgraduate research consultation, or seminary admissions guidance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-md shrink-0 cursor-pointer transition-colors w-full sm:w-auto"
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
          {/* Left: Direct Channels & Campuses (2x2 Cards on Mobile) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-3 sm:space-y-4">
              <h2 className="font-serif text-lg sm:text-2xl font-bold text-slate-900">
                Direct Contact Channels
              </h2>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-4">
                <a
                  href={PROFESSOR_PROFILE.phoneHref}
                  className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-400 transition-colors min-w-0"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-800 mt-0.5 shrink-0" />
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
                  className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-amber-50/70 border border-amber-200 hover:border-amber-400 transition-colors min-w-0"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-800 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-amber-900 block">
                      WhatsApp
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 break-words">
                      {PROFESSOR_PROFILE.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${PROFESSOR_PROFILE.email}`}
                  className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-teal-800 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-slate-700 block">
                      Official Email
                    </span>
                    <span className="text-[11px] sm:text-sm font-bold text-slate-900 break-all">
                      {PROFESSOR_PROFILE.email}
                    </span>
                  </div>
                </a>

                <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200 min-w-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs font-bold text-slate-700 block">
                      Primary Locations
                    </span>
                    <span className="text-[10px] sm:text-sm text-slate-700 leading-snug block">
                      {PROFESSOR_PROFILE.locations}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-3 sm:space-y-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-700" />
                <span>Institutional Offices</span>
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-[11px] sm:text-sm">
                {AFFILIATIONS.slice(0, 3).map((aff) => (
                  <li
                    key={aff.name}
                    className="bg-slate-50 lg:bg-transparent p-2.5 lg:p-0 lg:pb-2.5 rounded-xl lg:rounded-none border lg:border-0 lg:border-b border-slate-100 last:border-0 lg:last:pb-0"
                  >
                    <span className="font-bold text-slate-900 block leading-snug">{aff.name}</span>
                    <span className="text-emerald-800 font-medium block mt-0.5 leading-snug">
                      {aff.role}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={PROFESSOR_PROFILE.jamiaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-amber-700"
              >
                <span>Visit Jamia Sher-e-Rabbani Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right: Structured Academic Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm no-print">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-1.5">
              Compose an Academic Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mb-5">
              Fill out the fields below and dispatch your message directly via Email or WhatsApp without intermediary forms.
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-[11px] sm:text-xs font-bold text-slate-700 mb-1">
                    Your Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Prof. / Dr. / Student"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                  />
                </div>
                <div>
                  <label htmlFor="inq-org" className="block text-[11px] sm:text-xs font-bold text-slate-700 mb-1">
                    Institution
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="University / Org"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-subject" className="block text-[11px] sm:text-xs font-bold text-slate-700 mb-1">
                  Inquiry Purpose
                </label>
                <select
                  id="inq-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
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
                <label htmlFor="inq-msg" className="block text-[11px] sm:text-xs font-bold text-slate-700 mb-1">
                  Message Details
                </label>
                <textarea
                  id="inq-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your academic proposal, dates, or inquiry details..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                />
              </div>

              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 pt-1">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
                >
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Send Email</span>
                </a>
                <a
                  href={buildWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-sm transition-colors"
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
