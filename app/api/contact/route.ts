import { getCloudflareContext } from "@opennextjs/cloudflare";
import { siteConfig } from "@/content/site-config";
import { digest, sendEnquiry } from "@/lib/contact-mail";
import { parseEnquiry } from "@/lib/enquiry";

type Limiter = { limit(options: { key: string }): Promise<{ success: boolean }> };
declare global {
  interface CloudflareEnv {
    CONTACT_LIMIT: Limiter;
    CONTACT_TOTAL: Limiter;
    RESEND_API_KEY?: string;
  }
}

function reply(status: number, data: object = {}) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      ...(status === 429 && { "Retry-After": "60" }),
    },
  });
}

export async function POST(request: Request) {
  if (siteConfig.companyContactEmail !== "info@rwaq.app" ||
      siteConfig.productionUrl !== "https://rwaq.app") return reply(404);
  if (request.headers.get("origin") !== siteConfig.productionUrl) return reply(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415);

  const maxBytes = 16384;
  if (Number(request.headers.get("content-length")) > maxBytes) return reply(413);
  const reader = request.body?.getReader();
  if (!reader) return reply(400);
  let input;
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let body = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return reply(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    input = parseEnquiry(JSON.parse(body + decoder.decode()));
  } catch {
    return reply(400);
  }
  if (!input) return reply(400);

  try {
    const { env } = getCloudflareContext();
    const ip = request.headers.get("cf-connecting-ip");
    if (!env.RESEND_API_KEY || !ip) return reply(503);
    const recipient = await digest(input.email.toLowerCase());
    if (!(await env.CONTACT_LIMIT.limit({ key: "ip:" + ip })).success ||
        !(await env.CONTACT_LIMIT.limit({ key: "email:" + recipient })).success ||
        !(await env.CONTACT_TOTAL.limit({ key: "contact" })).success) return reply(429);

    const sent = await sendEnquiry(input, env.RESEND_API_KEY);
    return sent ? reply(200, sent) : reply(502);
  } catch {
    return reply(503);
  }
}
