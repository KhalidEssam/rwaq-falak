import "server-only";
import { cookies } from "next/headers";

const providerCookie = "__Secure-neon-auth.session_token";
export const sessionCookie = "__Host-rwaq-cms";
export const sessionOptions = {
  httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 8 * 60 * 60,
} as const;

export function configured() {
  return Boolean(process.env.NEON_AUTH_BASE_URL && process.env.CMS_DATABASE_URL &&
    process.env.CMS_ADMIN_EMAIL && process.env.CMS_ADMIN_USER_ID);
}

function auth(path: string, token?: string, body?: object) {
  return fetch(process.env.NEON_AUTH_BASE_URL + path, {
    method: body ? "POST" : "GET",
    headers: {
      Origin: "https://rwaq.app",
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Cookie: providerCookie + "=" + token }),
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    // Workers supports manual redirects. Callers reject all non-2xx responses.
    redirect: "manual",
    signal: AbortSignal.timeout(12000),
  });
}

function isOwner(user?: { id?: string; email?: string; emailVerified?: boolean }) {
  return user?.emailVerified === true && user.id === process.env.CMS_ADMIN_USER_ID &&
    user.email?.toLowerCase() === process.env.CMS_ADMIN_EMAIL;
}

function validToken(token?: string): token is string {
  return !!token && /^[A-Za-z0-9._~%+=/-]{16,1024}$/.test(token);
}

export async function isAdmin() {
  if (!configured()) return false;
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!validToken(token)) return false;
  const res = await auth("/get-session?disableCookieCache=true", token);
  if (!res.ok) return false;
  const data = await res.json();
  return isOwner(data?.user) && data.session?.userId === data.user.id &&
    Date.parse(data.session.expiresAt) > Date.now() &&
    Date.now() - Date.parse(data.session.createdAt) < sessionOptions.maxAge * 1000;
}

export async function requestCode(email: string) {
  if (email !== process.env.CMS_ADMIN_EMAIL) return;
  const res = await auth("/email-otp/send-verification-otp", undefined, { email, type: "sign-in" });
  if (!res.ok || !(await res.json()).success) throw new Error("Sign-in unavailable");
}

export async function verifyCode(email: string, otp: string) {
  if (email !== process.env.CMS_ADMIN_EMAIL || !/^\d{6}$/.test(otp)) return;
  const res = await auth("/sign-in/email-otp", undefined, { email, otp });
  if (!res.ok || !isOwner((await res.json()).user)) return;
  // Forward only the signed session token. Never accept a browser-supplied user profile.
  const token = res.headers.get("set-cookie")
    ?.match(/(?:^|,\s*)__Secure-neon-auth\.session_token=([^;,]+)/)?.[1];
  return validToken(token) ? token : undefined;
}

export async function endSession() {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (validToken(token)) {
    const res = await auth("/sign-out", token, {});
    if (!res.ok) throw new Error("Sign-out failed");
  }
}
