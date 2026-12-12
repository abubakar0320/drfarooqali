import type { Metadata } from 'next';
import { VAULT_DOCUMENTS } from '@/data/vaultCatalog';
import { getExpectedUsername, getVaultSession } from '@/lib/vaultAuth';
import VaultLoginClient from './VaultLoginClient';
import VaultDashboardClient from './VaultDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Private Document Vault — Dr. Farooq Ali',
  description:
    'Private login-protected personal document dashboard exclusively for Dr. Farooq Ali.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function DashboardPage() {
  const session = await getVaultSession();

  if (!session) {
    return <VaultLoginClient username={getExpectedUsername()} />;
  }

  // Strip server filesystem storagePath before passing catalog to client
  const clientDocs = VAULT_DOCUMENTS.map(
    ({ storagePath: _storagePath, ...rest }) => {
      void _storagePath;
      return rest;
    }
  );

  return (
    <VaultDashboardClient documents={clientDocs} username={session.sub} />
  );
}
