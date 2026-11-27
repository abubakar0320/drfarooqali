import Link from 'next/link';
import { ArrowLeft, GraduationCap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-slate-50/40">
      <div className="w-16 h-16 rounded-2xl bg-emerald-900 text-amber-300 flex items-center justify-center mb-5 shadow-md">
        <GraduationCap className="w-8 h-8" />
      </div>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-600 max-w-md mb-6">
        The academic portfolio page you requested could not be found. Return to Dr. Farooq Ali&apos;s homepage to explore degrees, research, and verified credentials.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
