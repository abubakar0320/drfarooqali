import type { Metadata } from 'next';
import CredentialsClient from './CredentialsClient';

export const metadata: Metadata = {
  title: 'All Verified Documents & Credentials (40 Scans)',
  description:
    'Complete archive of all 40 verified academic degrees, transcripts, Mufti Takhassus & Tajweed sanads, Hadith Ijazah, HEC equivalence, official university verifications, and experience certificates of Dr. Farooq Ali.',
};

export default function CredentialsPage() {
  return <CredentialsClient />;
}
