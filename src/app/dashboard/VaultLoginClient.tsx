'use client';

import React, { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PROFESSOR_PROFILE } from '@/data/profileData';

interface VaultLoginClientProps {
  username: string;
}

export default function VaultLoginClient({ username }: VaultLoginClientProps) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMsg('Please enter your vault password.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/vault/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password: password.trim() }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Incorrect password. Please try again.');
        setSubmitting(false);
        return;
      }

      setPassword('');
      router.refresh();
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[82vh] bg-gradient-to-br from-slate-950 via-emerald-950 to-indigo-950 flex items-center justify-center px-3 py-10 sm:py-16 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.25), transparent 45%), radial-gradient(circle at 80% 80%, rgba(251, 191, 36, 0.2), transparent 45%)',
        }}
      />

      <div className="w-full max-w-md relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 hover:text-amber-300 mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Public Website</span>
        </Link>

        <div className="rounded-3xl bg-white/95 backdrop-blur-md border-2 border-amber-300/60 shadow-2xl overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-emerald-500 via-amber-400 to-indigo-600" />

          <div className="p-6 sm:p-8">
            {/* Identity Header */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-lg mb-3 bg-slate-100">
                <Image
                  src={PROFESSOR_PROFILE.portraitImage}
                  alt={PROFESSOR_PROFILE.shortName}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
                <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md border border-white">
                  <Lock className="w-3 h-3" />
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-[11px] font-bold mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>AES-256 Encrypted Private Vault</span>
              </span>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950">
                Dr. Farooq Ali
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Private Personal Document Dashboard
              </p>
              <p
                dir="rtl"
                lang="ur"
                className="text-xs font-semibold text-emerald-800 mt-1.5"
              >
                صرف ڈاکٹر فاروق علی کے ذاتی استعمال کے لیے — صرف پاسورڈ درج کریں
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Pre-filled Locked Username Badge */}
              <div className="rounded-xl bg-slate-100 border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-emerald-600/15 text-emerald-700 flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Owner Account (Pre-Filled)
                    </span>
                    <span className="block text-sm font-bold text-slate-900 truncate">
                      {username}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                  Verified ID
                </span>
              </div>

              {/* Password Field — ONLY thing Dr. Farooq Ali needs to type */}
              <div>
                <label
                  htmlFor="vault-password"
                  className="block text-xs font-bold text-slate-800 mb-1.5"
                >
                  Enter Password / پاسورڈ درج کریں
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <KeyRound className="w-4 h-4" />
                  </span>
                  <input
                    id="vault-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                    autoComplete="current-password"
                    required
                    placeholder="Enter password..."
                    className="w-full pl-10 pr-11 py-3 rounded-xl border-2 border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 outline-none text-base font-semibold text-slate-950 tracking-wider bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-300 text-rose-800 px-3.5 py-2.5 text-xs font-semibold"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-700 via-teal-700 to-indigo-700 hover:from-emerald-600 hover:to-indigo-600 disabled:opacity-60 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-amber-300" />
                <span>
                  {submitting ? 'Unlocking Private Vault...' : 'Unlock Private Dashboard'}
                </span>
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-200 text-[11px] text-slate-500 text-center leading-relaxed">
              Protected by server-side scrypt verification, HttpOnly signed sessions, and AES-256-GCM encryption at rest. Unauthorized access is blocked.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
