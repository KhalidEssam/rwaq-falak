import Image from "next/image";
import type { JSONContent } from "@tiptap/react";
import type { ReactNode } from "react";
import { safeLink, type Details } from "@/lib/cms/model";

function render(node: JSONContent, key = 0): ReactNode {
  const children = node.content?.map(render);
  switch (node.type) {
    case "doc":
      return children;
    case "paragraph":
      return (
        <p key={key} dir="auto">
          {children}
        </p>
      );
    case "heading":
      return node.attrs?.level === 3 ? (
        <h3 key={key} dir="auto">
          {children}
        </h3>
      ) : (
        <h2 key={key} dir="auto">
          {children}
        </h2>
      );
    case "hardBreak":
      return <br key={key} />;
    case "orderedList":
      return <ol key={key}>{children}</ol>;
    case "bulletList":
      return <ul key={key}>{children}</ul>;
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "text": {
      let text: ReactNode = node.text;
      for (const m of node.marks || []) {
        if (m.type === "bold") text = <strong>{text}</strong>;
        if (m.type === "italic") text = <em>{text}</em>;
        if (m.type === "strike") text = <s>{text}</s>;
        if (m.type === "underline") text = <u>{text}</u>;
        if (m.type === "link" && safeLink(m.attrs?.href))
          text = <a href={m.attrs.href}>{text}</a>;
      }
      return <span key={key}>{text}</span>;
    }
    default:
      return null;
  }
}

export function PublicationBody({
  data,
  body,
  preview,
}: {
  data: Details;
  body: string;
  preview?: boolean;
}) {
  return (
    <>
      {data.summary && (
        <p className="my-6 text-xl" dir="auto">
          {data.summary}
        </p>
      )}
      {data.role && <p className="my-6 font-bold">Our role · {data.role}</p>}
      {data.images?.map(({ id, alt }, i) => (
        <Image
          key={id}
          unoptimized
          src={"/media/" + id + (preview ? "?preview=1" : "")}
          alt={alt}
          width={1440}
          height={900}
          className="my-6 h-auto w-full rounded-2xl"
          loading={i ? "lazy" : "eager"}
        />
      ))}
      <div className="publication">
        {data.doc ? (
          render(data.doc)
        ) : (
          <p className="whitespace-pre-wrap">{body}</p>
        )}
      </div>
      {safeLink(data.website) && (
        <a
          href={data.website}
          className="mt-8 inline-block font-bold text-brand-iris underline"
        >
          Visit project ↗
        </a>
      )}
    </>
  );
}
