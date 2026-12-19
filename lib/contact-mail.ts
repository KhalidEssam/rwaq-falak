import type { Enquiry } from "./enquiry";

type Message = {
  from: string;
  to: string;
  reply_to: string;
  subject: string;
  text: string;
  html?: string;
};

export async function digest(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}

export async function sendEnquiry(input: Enquiry, key: string, send = fetch) {
  // Retrying an identical request within Resend's 24-hour window reuses both IDs.
  const id = await digest(JSON.stringify(input));
  const reference = "RF-" + id.slice(0, 10).toUpperCase();
  const inbox = "info@rwaq.app";

  async function deliver(kind: "enquiry" | "confirmation", mail: Message) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await send("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + key,
            "Content-Type": "application/json",
            "Idempotency-Key": `contact/${kind}/${id}`,
          },
          body: JSON.stringify(mail),
          signal: AbortSignal.timeout(6500),
          redirect: "manual",
          cache: "no-store",
        });
        if (response.ok) return Boolean((await response.json()).id);
        if (response.status < 500 && response.status !== 429) break;
      } catch {
        // A network timeout can occur after acceptance. Retry with the same key.
      }
      if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 1100));
    }
    console.warn("Contact email unavailable", kind, reference);
    return false;
  }

  const accepted = await deliver("enquiry", {
    from: "Rwaq Falak Website <website@rwaq.app>",
    to: inbox,
    reply_to: input.email,
    subject: `${input.topic} · ${reference}`,
    text: [
      `${input.name} <${input.email}>`,
      input.topic,
      "",
      input.message,
      "",
      `Website enquiry · ${reference}`,
    ].join("\n"),
  });
  if (!accepted) return null;

  // Never echo arbitrary visitor text, names or links to an unverified address.
  const heading = "We received your enquiry";
  const copy = "Thank you for contacting Rwaq Falak. Our team will review your message and reply to this email address.";
  const followUp = "If you have anything to add, just reply to this email.";
  const confirmed = await deliver("confirmation", {
    from: "Rwaq Falak <info@rwaq.app>",
    to: input.email,
    reply_to: inbox,
    subject: `${heading} · ${reference}`,
    text: [heading, copy, followUp, `Reference ${reference}`, "Rwaq Falak · rwaq.app"].join("\n\n"),
    html: `<div style="max-width:540px;margin:20px auto;padding:28px;font:17px/1.6 Arial,sans-serif;color:#191824;border-top:4px solid #5943b2">
      <strong style="color:#5943b2">Rwaq Falak</strong>
      <h1 style="font-size:28px;line-height:1.2">${heading}</h1>
      <p>${copy}</p><p>${followUp}</p>
      <p style="font-size:15px;color:#565463">Reference <strong>${reference}</strong></p>
      <a href="https://rwaq.app" style="color:#5943b2">rwaq.app</a>
    </div>`,
  });
  return { reference, confirmed };
}
