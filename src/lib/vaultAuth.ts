import crypto from 'crypto';
import { cookies } from 'next/headers';

export const VAULT_COOKIE_NAME = 'drfarooq_vault_session';
export const VAULT_SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

export interface VaultSession {
  sub: string;
  role: 'owner';
  iat: number;
  exp: number;
}

interface RateLimitEntry {
  failures: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 6;
const loginRateLimiter = new Map<string, RateLimitEntry>();

function getEnvOrThrow(name: string): string {
  const val = process.env[name];
  if (!val || !val.trim()) {
    throw new Error(`Missing required server environment variable: ${name}`);
  }
  return val.trim();
}

export function getExpectedUsername(): string {
  return (process.env.VAULT_USERNAME || 'drfarooqali').trim().toLowerCase();
}

export function checkLoginRateLimit(ipKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = loginRateLimiter.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    loginRateLimiter.delete(ipKey);
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.failures >= MAX_FAILED_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ipKey: string): void {
  const now = Date.now();
  const entry = loginRateLimiter.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    loginRateLimiter.set(ipKey, {
      failures: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
  } else {
    entry.failures += 1;
    loginRateLimiter.set(ipKey, entry);
  }
}

export function clearFailedLogins(ipKey: string): void {
  loginRateLimiter.delete(ipKey);
}

export function verifyVaultCredentials(
  usernameInput: string,
  passwordInput: string
): boolean {
  const expectedUser = getExpectedUsername();
  const normalizedUser = (usernameInput || expectedUser).trim().toLowerCase();

  const userBufA = Buffer.from(normalizedUser, 'utf8');
  const userBufB = Buffer.from(expectedUser, 'utf8');
  const userMatch =
    userBufA.length === userBufB.length &&
    crypto.timingSafeEqual(userBufA, userBufB);

  const salt = getEnvOrThrow('VAULT_PASSWORD_SALT');
  const expectedHashHex = getEnvOrThrow('VAULT_PASSWORD_HASH');
  const expectedHashBuf = Buffer.from(expectedHashHex, 'hex');

  const derivedBuf = crypto.scryptSync(passwordInput || '', salt, 64);
  const passwordMatch =
    derivedBuf.length === expectedHashBuf.length &&
    crypto.timingSafeEqual(derivedBuf, expectedHashBuf);

  return userMatch && passwordMatch;
}

function signPayload(encodedPayload: string): string {
  const secret = getEnvOrThrow('VAULT_SESSION_SECRET');
  return crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: VaultSession = {
    sub: username,
    role: 'owner',
    iat: nowSec,
    exp: nowSec + VAULT_SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const sig = signPayload(encodedPayload);
  return `${encodedPayload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null
): VaultSession | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, receivedSig] = parts;
  if (!encodedPayload || !receivedSig) return null;

  let expectedSig: string;
  try {
    expectedSig = signPayload(encodedPayload);
  } catch {
    return null;
  }

  const sigBufA = Buffer.from(receivedSig, 'utf8');
  const sigBufB = Buffer.from(expectedSig, 'utf8');
  if (
    sigBufA.length !== sigBufB.length ||
    !crypto.timingSafeEqual(sigBufA, sigBufB)
  ) {
    return null;
  }

  try {
    const jsonStr = Buffer.from(encodedPayload, 'base64url').toString('utf8');
    const parsed = JSON.parse(jsonStr) as VaultSession;
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      parsed.role !== 'owner' ||
      typeof parsed.sub !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= nowSec
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getVaultSession(): Promise<VaultSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isHttpsRequest(request: Request): boolean {
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim() === 'https';
  }
  return request.url.startsWith('https://');
}
