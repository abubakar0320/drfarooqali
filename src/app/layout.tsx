import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PROFESSOR_PROFILE } from '@/data/profileData';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Dr. Farooq Ali | Ph.D. Islamic Studies — Professor & Scholar',
    template: '%s | Dr. Farooq Ali',
  },
  description:
    'Official academic portfolio of Dr. Farooq Ali (Ph.D. Islamic Studies, GCUF; M.Phil., Minhaj University Lahore; M.Ed., B.Ed., HEC-equivalent Shahadat-ul-Almia) — Assistant Professor at NCBA&E DHA Lahore and Principal at Jamia Sher-e-Rabbani.',
  keywords: [
    'Dr. Farooq Ali',
    'Dr. Farooq Ali Rabbani',
    'Islamic Studies Professor Pakistan',
    'Ph.D. Islamic Studies GCUF',
    'NCBA&E DHA Campus Lahore',
    'Jamia Sher-e-Rabbani Principal',
    'Seerah Research Scholar',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFESSOR_PROFILE.shortName,
    alternateName: PROFESSOR_PROFILE.fullName,
    jobTitle: PROFESSOR_PROFILE.primaryTitle,
    email: `mailto:${PROFESSOR_PROFILE.email}`,
    telephone: PROFESSOR_PROFILE.phoneDisplay,
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Government College University Faisalabad' },
      { '@type': 'CollegeOrUniversity', name: 'Minhaj University Lahore' },
      { '@type': 'CollegeOrUniversity', name: 'Allama Iqbal Open University' },
      { '@type': 'CollegeOrUniversity', name: 'University of the Punjab' },
    ],
    worksFor: [
      { '@type': 'CollegeOrUniversity', name: 'National College of Business Administration & Economics (NCBA&E)' },
      { '@type': 'EducationalOrganization', name: 'Jamia Sher-e-Rabbani Manawala' },
    ],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
