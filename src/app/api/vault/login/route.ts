import { NextResponse } from 'next/server';
import {
  VAULT_COOKIE_NAME,
  VAULT_SESSION_TTL_SECONDS,
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  getExpectedUsername,
  isHttpsRequest,
  recordFailedLogin,
  verifyVaultCredentials,
} from '@/lib/vaultAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'local';
}

export async function POST(request: Request) {
  const ipKey = getClientIp(request);
  const limit = checkLoginRateLimit(ipKey);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed attempts. Please try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minute(s).`,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSeconds),
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { username?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { error: 'Invalid login request format.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const username =
    typeof body.username === 'string' && body.username.trim()
      ? body.username.trim()
      : getExpectedUsername();
  const password = typeof body.password === 'string' ? body.password : '';

  let isValid = false;
  try {
    isValid = verifyVaultCredentials(username, password);
  } catch (err) {
    console.error('Vault auth configuration error:', err);
    return NextResponse.json(
      {
        error:
          'Vault authentication is not yet configured on this server. Please set VAULT_* environment variables.',
      },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!isValid) {
    recordFailedLogin(ipKey);
    // Small constant delay to discourage rapid password guessing
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json(
      { error: 'Incorrect password. Only Dr. Farooq Ali can access this vault.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  clearFailedLogins(ipKey);
  const token = createSessionToken(getExpectedUsername());

  const response = NextResponse.json(
    {
      ok: true,
      user: {
        username: getExpectedUsername(),
        name: 'Dr. Farooq Ali',
      },
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    }
  );

  response.cookies.set(VAULT_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isHttpsRequest(request),
    sameSite: 'lax',
    path: '/',
    maxAge: VAULT_SESSION_TTL_SECONDS,
  });

  return response;
}
