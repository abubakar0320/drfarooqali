import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import type { VaultDocument } from '@/data/vaultCatalog';

function getEncryptionKeyBuffer(): Buffer {
  const hexKey = process.env.VAULT_ENCRYPTION_KEY?.trim();
  if (!hexKey) {
    throw new Error('Missing VAULT_ENCRYPTION_KEY environment variable');
  }
  const keyBuf = Buffer.from(hexKey, 'hex');
  if (keyBuf.length !== 32) {
    throw new Error('VAULT_ENCRYPTION_KEY must be a 64-character hex string (32 bytes)');
  }
  return keyBuf;
}

export async function readVaultDocumentBuffer(doc: VaultDocument): Promise<Buffer> {
  const absPath = path.join(process.cwd(), doc.storagePath);

  if (doc.sourceKind === 'article-pdf') {
    return fs.readFile(absPath);
  }

  const encryptedRaw = await fs.readFile(absPath);
  if (encryptedRaw.length < 29) {
    throw new Error(`Invalid encrypted vault blob for document: ${doc.id}`);
  }

  const iv = encryptedRaw.subarray(0, 12);
  const authTag = encryptedRaw.subarray(12, 28);
  const ciphertext = encryptedRaw.subarray(28);

  const keyBuf = getEncryptionKeyBuffer();
  const decipher = crypto.createDecipheriv('aes-256-gcm', keyBuf, iv);
  decipher.setAuthTag(authTag);

  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}
