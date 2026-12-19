export const topics = ["New project", "Partnership", "General enquiry"] as const;
export const limits = { name: 100, email: 254, message: 4000 };

export function parseEnquiry(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const { name, email, topic, message, website } = input as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" ||
      typeof message !== "string" || website !== "") return null;

  const subject = topics.find(value => value === topic);
  const address = email.trim();
  const [local, domain] = address.split("@");
  if (!subject || !name.trim() || name.length > limits.name || /[\r\n\p{Cc}]/u.test(name) ||
      !message.trim() || message.length > limits.message || message.includes("\0") ||
      address.length > limits.email || /[\r\n]/.test(email) ||
      !local || local.length > 64 || !domain || domain.toLowerCase() === "rwaq.app" ||
      !/^[a-z0-9_+'%-]+(?:\.[a-z0-9_+'%-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(address)) {
    return null;
  }

  return { name: name.trim(), email: address, topic: subject, message: message.trim() };
}

export type Enquiry = NonNullable<ReturnType<typeof parseEnquiry>>;
