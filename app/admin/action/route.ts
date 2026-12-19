import { NextResponse } from "next/server";
import {
  configured,
  endSession,
  isAdmin,
  requestCode,
  sessionCookie,
  sessionOptions,
  verifyCode,
} from "@/lib/cms/auth";
import { database, savePortfolioLayout, writePost } from "@/lib/cms/posts";

function reply(status: number, id?: string) {
  return NextResponse.json(
    { id },
    { status, headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  const host = request.headers.get("host") ?? "";
  const local =
    process.env.NODE_ENV === "development" &&
    /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const origin = local ? "http://" + host : "https://rwaq.app";
  if (request.headers.get("origin") !== origin) return reply(403);
  const type = request.headers.get("content-type")?.split(";")[0];
  if (type !== "application/x-www-form-urlencoded" && type !== "image/webp") {
    return reply(415);
  }
  if (!configured()) return reply(503);
  const length = Number(request.headers.get("content-length"));
  if (length > 786432) return reply(413);

  try {
    if (type === "image/webp") {
      if (!(await isAdmin())) return reply(401);
      const alt = decodeURIComponent(
        request.headers.get("x-image-alt") ?? "",
      ).trim();
      if (!alt || alt.length > 180) return reply(400);
      const bytes = Buffer.from(await request.arrayBuffer());
      if (
        bytes.length > 786432 ||
        bytes.length < 20 ||
        bytes.toString("latin1", 0, 4) !== "RIFF" ||
        bytes.readUInt32LE(4) !== bytes.length - 8 ||
        bytes.toString("latin1", 8, 12) !== "WEBP" ||
        !["VP8 ", "VP8L", "VP8X"].includes(bytes.toString("latin1", 12, 16))
      )
        return reply(400);
      const [image] = await database()`INSERT INTO cms.media (alt,image)
        VALUES (${alt},decode(${bytes.toString("base64")},'base64')) RETURNING id`;
      return reply(201, image?.id);
    }
    const text = await request.text();
    if (text.length > 600000) return reply(413);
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
    if (!action || !(await isAdmin())) return reply(401);
    if (action === "reorder") return reply(await savePortfolioLayout(form));
    const id = await writePost(action, form);
    if (id === null) return reply(400);
    return id ? reply(200, id) : reply(409);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "23505")
      return reply(422);
    return reply(503);
  }
}
