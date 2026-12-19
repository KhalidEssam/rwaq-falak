import { expect, test } from "@playwright/test";
import { parseEnquiry } from "../../lib/enquiry";
import { sendEnquiry } from "../../lib/contact-mail";

const sample = {
  name: "  Nora  ", email: "nora+website@example.org", website: "",
  topic: "New project", message: "Can we meet?\n<script>alert(1)</script>",
};

test("rejects invalid, oversized and automated submissions", () => {
  expect(parseEnquiry(sample)?.name).toBe("Nora");
  for (const bad of [
    { email: "a@b" }, { email: "a@b.co\r\nBcc: x@y.net" }, { email: "x@y.com,z@y.com" },
    { name: "A\r\nB" }, { name: " " }, { message: "   " }, { message: "a".repeat(4001) },
    { topic: "Custom header" }, { website: "https://example.org" }, { email: ["a@b.org"] },
  ]) expect(parseEnquiry({ ...sample, ...bad })).toBeNull();
});

function mailbox(codes: number[]) {
  const mails: { key: string; data: Record<string, string> }[] = [];
  const fake: typeof fetch = async (url, options) => {
    const headers = new Headers(options?.headers);
    if (url !== "https://api.resend.com/emails" || headers.get("authorization") !== "Bearer test") {
      return Response.json({}, { status: 401 });
    }
    mails.push({ key: headers.get("idempotency-key")!, data: JSON.parse(String(options?.body)) });
    return Response.json({ id: "accepted" }, { status: codes.shift() ?? 200 });
  };
  return { fake, mails };
}

test("routes enquiries and confirmations separately, without relaying user content", async () => {
  const { fake, mails } = mailbox([]);
  const input = parseEnquiry(sample)!;
  const result = await sendEnquiry(input, "test", fake);
  expect(result?.confirmed).toBe(true);
  expect(mails).toHaveLength(2);
  expect(mails[0]?.data).toMatchObject({ to: "info@rwaq.app", reply_to: input.email });
  expect(mails[0]?.data.text).toContain(sample.message);
  expect(mails[0]?.data.html).toBeUndefined();
  expect(mails[1]?.data).toMatchObject({ to: input.email, reply_to: "info@rwaq.app" });
  expect(mails[1]?.data.html).toContain(result!.reference);
  expect(mails[1]?.data.text).not.toContain("Nora");
  expect(JSON.stringify(mails[1])).not.toContain("<script>");
  expect(mails[0]?.key).not.toEqual(mails[1]?.key);
  expect(mails[0]?.key).toMatch(/^contact\/enquiry\/[a-f0-9]{64}$/);
  await sendEnquiry(input, "test", fake);
  expect(mails.slice(2)).toEqual(mails.slice(0, 2));
});

test("does not acknowledge failed enquiries or ask customers to repeat accepted ones", async () => {
  const input = parseEnquiry(sample)!;
  const failed = mailbox([403]);
  expect(await sendEnquiry(input, "test", failed.fake)).toBeNull();
  expect(failed.mails).toHaveLength(1);
  const partial = mailbox([200, 422]);
  expect((await sendEnquiry(input, "test", partial.fake))?.confirmed).toBe(false);
  const retry = mailbox([200, 429, 200]);
  expect((await sendEnquiry(input, "test", retry.fake))?.confirmed).toBe(true);
  expect(retry.mails[1]).toEqual(retry.mails[2]);
});
