import type { JSONContent } from "@tiptap/react";

export const sections = {
  updates: ["Updates", "Update"],
  blog: ["Blog", "Article"],
  portfolio: ["Portfolio", "Project"],
} as const;
export type Kind = keyof typeof sections;
export const isKind = (s?: string): s is Kind =>
  !!s && Object.hasOwn(sections, s);
export const uuid = /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
export const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export type Asset = { id: string; alt: string };
export type Details = {
  doc?: JSONContent;
  summary?: string;
  seo?: string;
  description?: string;
  hidden?: boolean;
  role?: string;
  website?: string;
  images?: Asset[];
  logo?: string;
  demo?: string;
};
export type Entry = {
  id: string;
  kind: Kind;
  title: string;
  slug: string;
  live: boolean;
  changed: boolean;
  position?: number;
  featured?: boolean;
  layoutVersion?: number;
  updated: string;
};
export type Post = Entry & { body: string; revision: number; draft: Details };
export type Revision = {
  revision: number;
  event: string;
  title: string;
  created: string;
  post_id: string;
};
export type Publication = Pick<
  Post,
  "id" | "kind" | "slug" | "title" | "body"
> & {
  data: Details;
  published: string;
  featured?: boolean;
};
export function date(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Cairo",
  });
}
export function safeLink(value: unknown): value is string {
  if (
    typeof value !== "string" ||
    !/^https:\/\//i.test(value) ||
    value.length > 1000
  )
    return false;
  try {
    const url = new URL(value);
    return !url.username && !url.password;
  } catch {
    return false;
  }
}
export function textDocument(body: string): JSONContent {
  return {
    type: "doc",
    content: body
      .split("\n")
      .map((text) => ({
        type: "paragraph",
        content: text ? [{ type: "text", text }] : [],
      })),
  };
}

// Rebuild allowed nodes and attributes. Never store pasted HTML or arbitrary editor attributes.
export function cleanDocument(doc: JSONContent) {
  let count = 0;
  const lines: string[] = [];
  function clean(node: JSONContent, depth: number): JSONContent {
    if (++count > 4000 || depth > 12) throw Error();
    const type = node.type;
    if (type === "text" && typeof node.text === "string" && node.text) {
      lines.push(node.text);
      const marks = node.marks?.map((mark) => {
        if (["bold", "italic", "strike", "underline"].includes(mark.type))
          return { type: mark.type };
        if (mark.type === "link" && safeLink(mark.attrs?.href))
          return { type: "link", attrs: { href: mark.attrs.href } };
        throw Error();
      });
      return { type, text: node.text, marks };
    }
    if (type === "hardBreak") {
      lines.push("\n");
      return { type };
    }
    if (
      !type ||
      ![
        "doc",
        "paragraph",
        "heading",
        "bulletList",
        "orderedList",
        "listItem",
        "blockquote",
      ].includes(type)
    )
      throw Error();
    const content = (node.content || []).map((child) =>
      clean(child, depth + 1),
    );
    if (type === "heading" || type === "paragraph") lines.push("\n");
    return type === "heading"
      ? { type, attrs: { level: node.attrs?.level === 3 ? 3 : 2 }, content }
      : { type, content };
  }
  if (doc.type !== "doc") throw Error();
  return { doc: clean(doc, 0), body: lines.join("").trim() };
}
