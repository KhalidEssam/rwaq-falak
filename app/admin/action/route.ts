import { NextResponse } from "next/server";
import {
  configured, endSession, isAdmin, requestCode, sessionCookie, sessionOptions, verifyCode,
} from "@/lib/cms/auth";
import { writePost } from "@/lib/cms/posts";

function reply(status: number, id?: string) {
  return NextResponse.json({ id }, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const host = request.headers.get("host") ?? "";
  const local = process.env.NODE_ENV === "development" && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const origin = local ? "http://" + host : "https://rwaq.app";
  if (request.headers.get("origin") !== origin) return reply(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded") {
    return reply(415);
  }
  if (!configured()) return reply(503);
  const length = Number(request.headers.get("content-length"));
  if (length > 200000) return reply(413);

  try {
    const text = await request.text();
    if (text.length > 200000) return reply(413);
    const form = new URLSearchParams(text);
    const action = form.get("action");
    const email = form.get("email")?.trim().toLowerCase() ?? "";
    if (action === "request") {
      await requestCode(email);
      return reply(200);
    }
    if (action === "verify") {
      const token = await verifyCode(email, form.get("code")?.trim() ?? "");
      if (!token) return reply(401);
      const result = reply(200);
      result.cookies.set(sessionCookie, token, sessionOptions);
      return result;
    }
    if (action === "logout") {
      const result = reply(200);
      await endSession();
      result.cookies.set(sessionCookie, "", { ...sessionOptions, maxAge: 0 });
      return result;
    }
    if (!action || !await isAdmin()) return reply(401);
    const id = await writePost(action, form);
    if (id === null) return reply(400);
    return id ? reply(200, id) : reply(409);
  } catch {
    return reply(503);
  }
}
