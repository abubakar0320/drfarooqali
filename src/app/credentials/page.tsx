import type { Metadata } from 'next';
import CredentialsClient from './CredentialsClient';

export const metadata: Metadata = {
  title: 'All Verified Documents & Credentials (22 Scans)',
  description:
    'Complete archive of all 22 verified academic degrees, official transcripts, HEC equivalence recognition, Islamic sanads, board result cards, and institutional experience certificates of Dr. Farooq Ali (CNIC excluded for privacy).',
};

export default function CredentialsPage() {
  return <CredentialsClient />;
}
