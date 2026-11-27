import type { Metadata } from 'next';
import CredentialsClient from './CredentialsClient';

export const metadata: Metadata = {
  title: 'Verified Credentials Gallery',
  description:
    'Verified university degree scans, HEC equivalence recognition, classical Islamic sanads, experience letters, and certifications of Dr. Farooq Ali.',
};

export default function CredentialsPage() {
  return <CredentialsClient />;
}
