import type { Metadata } from 'next';
import { PROFESSOR_PROFILE, PUBLISHED_ARTICLES } from '@/data/profileData';
import ArticlesClient from './ArticlesClient';

export const metadata: Metadata = {
  title: 'Published Research Articles & PDF Reader',
  description:
    'Read full-text published research articles by Dr. Farooq Ali in CJSSR (2025), HEC Y-Category JIBAS (2022), and Mahana Noor-e-Islam — covering AI in Islamic Studies, Islamic & Chinese Governance, Dignity of Labor, Student & Women Protection in Seerah, and Shah Waliullah Dehlawi.',
  keywords: [
    'Dr. Farooq Ali Articles',
    'Dr. Farooq Ali Research Papers PDF',
    'CJSSR 2025 Islamic Studies AI',
    'JIBAS HEC Y Category Seerah Articles',
    'Islamic and Chinese Civilization Governance',
    'Women Protection Seerah-e-Tayyabah',
    'Importance of Hard Work and Labor Seerah',
    'Shah Waliullah Hayat Mubaraka Mahana Noor-e-Islam',
  ],
};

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
      <ArticlesClient />
    </>
  );
}
