import { NextResponse, type NextRequest } from 'next/server';
import { getVaultDocumentById } from '@/data/vaultCatalog';
import { getVaultSession } from '@/lib/vaultAuth';
import { readVaultDocumentBuffer } from '@/lib/vaultCrypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getVaultSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized — Please sign in to Dr. Farooq Ali Private Vault.' },
      {
        status: 401,
        headers: {
          'Cache-Control': 'private, no-store, no-cache, must-revalidate',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      }
    );
  }

  const { id } = await context.params;
  const doc = getVaultDocumentById(id);
  if (!doc) {
    return NextResponse.json(
      { error: 'Requested document not found.' },
      { status: 404, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    const fileBuf = await readVaultDocumentBuffer(doc);
    const isDownload = request.nextUrl.searchParams.get('download') === '1';
    const dispositionType = isDownload ? 'attachment' : 'inline';

    return new NextResponse(new Uint8Array(fileBuf), {
      status: 200,
      headers: {
        'Content-Type': doc.mimeType,
        'Content-Length': String(fileBuf.length),
        'Content-Disposition': `${dispositionType}; filename="${doc.downloadName}"`,
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  } catch (err) {
    console.error(`Vault file read/decrypt failed for ${id}:`, err);
    return NextResponse.json(
      { error: 'Unable to decrypt document on server. Check VAULT_ENCRYPTION_KEY.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
