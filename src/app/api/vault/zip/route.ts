import { NextResponse } from 'next/server';
import { getVaultDocumentById } from '@/data/vaultCatalog';
import { getVaultSession } from '@/lib/vaultAuth';
import { readVaultDocumentBuffer } from '@/lib/vaultCrypto';
import { buildZipBuffer } from '@/lib/zipBuilder';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const session = await getVaultSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized — Please sign in first.' },
      {
        status: 401,
        headers: {
          'Cache-Control': 'private, no-store',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      }
    );
  }

  let body: { ids?: unknown; bundleName?: unknown };
  try {
    body = (await request.json()) as { ids?: unknown; bundleName?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const rawIds = Array.isArray(body.ids) ? body.ids : [];
  const uniqueIds = Array.from(
    new Set(rawIds.filter((v): v is string => typeof v === 'string'))
  ).slice(0, 60);

  if (uniqueIds.length === 0) {
    return NextResponse.json(
      { error: 'Please select at least one document to download.' },
      { status: 400 }
    );
  }

  try {
    const entries = [];
    for (const id of uniqueIds) {
      const doc = getVaultDocumentById(id);
      if (!doc) continue;
      const data = await readVaultDocumentBuffer(doc);
      entries.push({ fileName: doc.downloadName, data });
    }

    if (entries.length === 0) {
      return NextResponse.json(
        { error: 'No valid documents selected.' },
        { status: 404 }
      );
    }

    const zipBuf = buildZipBuffer(entries);
    const safeSlug =
      typeof body.bundleName === 'string'
        ? body.bundleName.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48)
        : '';
    const zipFilename = safeSlug
      ? `Dr-Farooq-Ali-${safeSlug}.zip`
      : `Dr-Farooq-Ali-Documents-${entries.length}.zip`;

    return new NextResponse(new Uint8Array(zipBuf), {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Length': String(zipBuf.length),
        'Content-Disposition': `attachment; filename="${zipFilename}"`,
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  } catch (err) {
    console.error('Vault ZIP build failed:', err);
    return NextResponse.json(
      { error: 'Failed to prepare ZIP bundle on server.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
