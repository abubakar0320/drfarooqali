import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { PROFESSOR_PROFILE, PUBLISHED_ARTICLES } from '@/data/profileData';
import ArticlesClient from './ArticlesClient';

export const metadata: Metadata = {
  title: 'Published Research Articles & PDF Reader',
  description:
    'Read full-text peer-reviewed research articles by Dr. Farooq Ali published in CJSSR (2025) and HEC Y-Category JIBAS (2022), covering Artificial Intelligence in Islamic Studies, Islamic & Chinese Governance, Dignity of Labor, and Student & Women Protection in Seerah.',
  keywords: [
    'Dr. Farooq Ali Articles',
    'Dr. Farooq Ali Research Papers PDF',
    'CJSSR 2025 Islamic Studies AI',
    'JIBAS HEC Y Category Seerah Articles',
    'Islamic and Chinese Civilization Governance',
    'Women Protection Seerah-e-Tayyabah',
    'Importance of Hard Work and Labor Seerah',
  ],
};

function ArticlesReaderFallback() {
  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-emerald-50/70 via-white to-indigo-50/60 pb-16">
      <div className="bg-gradient-to-br from-emerald-950 via-teal-900 to-indigo-950 text-white py-10 border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="h-4 w-40 rounded bg-white/15 mb-3" />
          <div className="h-9 w-80 max-w-full rounded bg-white/20 mb-2" />
          <div className="h-4 w-96 max-w-full rounded bg-white/15" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6">
        <div className="h-[72vh] rounded-3xl bg-slate-100 border-2 border-teal-200 animate-pulse" />
      </div>
    </div>
  );
}

export default function ArticlesPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://drfarooqali.com';

  const scholarlyListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Published Research Articles by Dr. Farooq Ali',
    numberOfItems: PUBLISHED_ARTICLES.length,
    itemListElement: PUBLISHED_ARTICLES.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'ScholarlyArticle',
        headline: article.title,
        alternativeHeadline: article.urduTitle,
        datePublished: article.year,
        inLanguage: ['ur', 'en'],
        isPartOf: {
          '@type': 'Periodical',
          name: article.journal,
        },
        author: article.authors.map((a) => ({
          '@type': 'Person',
          name: a.name,
          ...(a.isPrimaryProfile ? { sameAs: PROFESSOR_PROFILE.orcidUrl } : {}),
        })),
        url: `${baseUrl}/articles?article=${article.slug}`,
        encoding: {
          '@type': 'MediaObject',
          encodingFormat: 'application/pdf',
          contentUrl: `${baseUrl}${article.pdfPath}`,
        },
        abstract: article.abstract,
        keywords: article.keywords.join(', '),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyListJsonLd) }}
      />
      <Suspense fallback={<ArticlesReaderFallback />}>
        <ArticlesClient />
      </Suspense>
    </>
  );
}
