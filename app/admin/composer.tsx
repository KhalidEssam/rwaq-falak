"use client";

import { useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Undo2,
} from "lucide-react";
import {
  safeLink,
  textDocument,
  type Asset,
  type Kind,
  type Post,
} from "@/lib/cms/model";
import { PublicationBody } from "@/components/Publication";
import { useDirtyForm, useSubmit } from "./forms";
import { Media } from "./media";
import { ProjectLogo } from "./project-logo";

export default function Composer({
  post,
  kind,
  assets,
}: {
  post?: Post;
  kind: Kind;
  assets: Asset[];
}) {
  const { submit, busy, error } = useSubmit();
  const form = useDirtyForm();
  const dirty = () => form.current?.setAttribute("data-dirty", "yes");
  const initial = post?.draft;
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug);
  const path =
    slug ??
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 80)
      .replace(/^-|-$/g, "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [role, setRole] = useState(initial?.role ?? "");
  const [website, setWebsite] = useState(initial?.website ?? "");
  const [seo, setSeo] = useState(initial?.seo ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [images, setImages] = useState<Asset[]>(initial?.images ?? []);
  const [library, setLibrary] = useState(assets);
  const addAsset = (asset: Asset) => setLibrary((items) => [asset, ...items]);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [preview, setPreview] = useState(false);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        code: false,
        codeBlock: false,
        horizontalRule: false,
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: false,
          linkOnPaste: false,
          isAllowedUri: safeLink,
        },
      }),
    ],
    content: initial?.doc ?? textDocument(post?.body ?? ""),
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "publication",
        role: "textbox",
        "aria-label": "Body",
        "aria-multiline": "true",
      },
    },
    onUpdate: dirty,
  });
  const active = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      [
        "bold",
        "italic",
        "heading",
        "bulletList",
        "orderedList",
        "blockquote",
        "link",
      ].map((item) => e?.isActive(item)),
  });
  if (!editor) return <p role="status">Opening editor…</p>;
  function link() {
    if (!editor) return;
    const href = window.prompt(
      "HTTPS link · leave empty to remove",
      editor.getAttributes("link").href ?? "https://",
    );
    if (href === null) return;
    const chain = editor.chain().focus().extendMarkRange("link");
    if (!href) chain.unsetLink().run();
    else if (safeLink(href)) chain.setLink({ href }).run();
    else window.alert("Enter a complete HTTPS address.");
  }
  const tools = [
    ["Bold", Bold, () => editor.chain().focus().toggleBold().run()],
    ["Italic", Italic, () => editor.chain().focus().toggleItalic().run()],
    [
      "Heading",
      Heading2,
      () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    ],
    [
      "Bullet list",
      List,
      () => editor.chain().focus().toggleBulletList().run(),
    ],
    [
      "Numbered list",
      ListOrdered,
      () => editor.chain().focus().toggleOrderedList().run(),
    ],
    ["Quote", Quote, () => editor.chain().focus().toggleBlockquote().run()],
    ["Insert link", Link2, link],
    ["Undo", Undo2, () => editor.chain().focus().undo().run()],
    ["Redo", Redo2, () => editor.chain().focus().redo().run()],
  ] as const;
  const url = `/${kind}/${path}`;
  return (
    <form
      method="post"
      action="/admin/action"
      ref={form}
      onChange={dirty}
      onSubmit={(event) => {
        if (uploadingLogo) {
          event.preventDefault();
          return;
        }
        const input = event.currentTarget.elements.namedItem(
          "doc",
        ) as HTMLInputElement;
        input.value = JSON.stringify(editor.getJSON());
        void submit(event);
      }}
    >
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <input type="hidden" name="revision" value={post?.revision ?? ""} />
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="doc" />
      {images.map((image) => (
        <input key={image.id} type="hidden" name="image" value={image.id} />
      ))}
      <div className="mb-6 flex flex-wrap items-center gap-5">
        <button
          className="studio-link"
          type="button"
          onClick={() => setPreview(!preview)}
        >
          {preview ? "Back to editing" : "Preview"}
        </button>
        {kind === "portfolio" && post && (
          <a
            href={"/admin/preview/" + post.id}
            className="studio-link"
            target="_blank"
            rel="noopener"
          >
            Preview saved portfolio ↗
          </a>
        )}
        {post?.live && (
          <a href={url} target="_blank" rel="noopener" className="studio-link">
            View live ↗
          </a>
        )}
        <span className="text-sm">
          {post?.live
            ? post.changed
              ? "Unpublished edits"
              : "Published"
            : "Private draft"}
        </span>
      </div>
      {preview && (
        <article className="mx-auto mb-8 max-w-3xl wrap-anywhere">
          <h2 className="text-4xl">{title || "Untitled"}</h2>
          <PublicationBody
            data={{ doc: editor.getJSON(), images, role, website, summary }}
            body=""
            preview
          />
        </article>
      )}
      <div hidden={preview}>
        <div className="grid gap-5">
          <label>
            Title
            <input
              name="title"
              dir="auto"
              className="studio-input text-xl!"
              required
              maxLength={160}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label>
            URL slug {post && "· fixed after first save"}
            <span className="mt-2 flex items-center gap-2">
              <span className="text-sm">/{kind}/</span>
              <input
                className="studio-input mt-0!"
                name="slug"
                required
                maxLength={80}
                pattern={kind === "blog" ? "(?!ar$)[a-z0-9]+(-[a-z0-9]+)*" : "[a-z0-9]+(-[a-z0-9]+)*"}
                readOnly={!!post}
                placeholder="project-name"
                value={path}
                onChange={(e) => setSlug(e.target.value)}
              />
            </span>
            {kind === "blog" && !post && (
              <span className="mt-2 block text-sm">
                For Arabic, add -ar to the English slug, e.g. checkout-in-egypt-ar.
                The slug ar is reserved for the Arabic index.
              </span>
            )}
          </label>
          <label>
            Summary
            <textarea
              className="studio-input"
              name="summary"
              dir="auto"
              rows={2}
              maxLength={300}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </label>
          {kind === "portfolio" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                Our role
                <input
                  name="role"
                  className="studio-input"
                  value={role}
                  maxLength={100}
                  placeholder="Design and development"
                  onChange={(e) => setRole(e.target.value)}
                />
              </label>
              <label>
                Project website
                <input
                  type="url"
                  name="website"
                  pattern="https://.+"
                  placeholder="https://"
                  className="studio-input"
                  maxLength={1000}
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>
          )}
          <div>
            <p className="mb-2 font-bold text-brand-ink">Body</p>
            <div className="overflow-hidden rounded-xl border border-brand-outline focus-within:border-brand-iris">
              <div className="flex flex-wrap gap-1 border-b border-brand-border bg-brand-surface p-2">
                {tools.map(([name, Icon, run], i) => (
                  <button
                    key={name}
                    type="button"
                    onClick={run}
                    aria-label={name}
                    title={name}
                    aria-pressed={active?.[i]}
                    className="grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-white aria-pressed:bg-brand-lilac aria-pressed:text-brand-iris"
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
              <EditorContent editor={editor} />
            </div>
          </div>
          {kind === "portfolio" && (
            <ProjectLogo
              slug={path}
              title={title}
              initial={initial?.logo}
              assets={library}
              onUpload={addAsset}
              uploading={uploadingLogo}
              setUploading={setUploadingLogo}
              dirty={dirty}
            />
          )}
          <details className="studio-panel" open={kind === "portfolio"}>
            <summary>
              Images · {images.length} of 8
              {kind === "portfolio" ? " · cover required to publish" : ""}
            </summary>
            <Media
              assets={library}
              onUpload={addAsset}
              selected={images}
              change={(next) => {
                setImages(next);
                dirty();
              }}
            />
          </details>
          <details className="studio-panel">
            <summary>Search and social previews</summary>
            <div className="grid gap-4">
              <label>
                Search title
                <input
                  className="studio-input"
                  name="seo"
                  maxLength={80}
                  value={seo}
                  placeholder={title}
                  onChange={(e) => setSeo(e.target.value)}
                />
              </label>
              <label>
                Meta description
                <textarea
                  name="description"
                  className="studio-input"
                  value={description}
                  maxLength={180}
                  placeholder={summary}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>
              <label>
                <input
                  type="checkbox"
                  name="hidden"
                  defaultChecked={initial?.hidden}
                />{" "}
                Exclude this page from search engines and the sitemap
              </label>
              <div className="rounded-xl bg-brand-surface p-5 wrap-anywhere">
                <p className="text-sm">rwaq.app{url}</p>
                <p className="text-xl font-bold text-brand-iris">
                  {seo || title} — Rwaq Falak
                </p>
                <p>
                  {description || summary || editor.getText().slice(0, 160)}
                </p>
              </div>
            </div>
          </details>
        </div>
      </div>
      <div className="mt-7 space-y-4">
        {error}
        {!preview && (
          <div className="flex flex-wrap items-center gap-5">
            <button className="studio-btn" disabled={busy || uploadingLogo} value="save">
              Save draft
            </button>
            {post && (
              <button
                className="studio-link"
                value="publish"
                disabled={busy || uploadingLogo || (kind === "portfolio" && !images.length)}
              >
                {post.live ? "Publish changes" : "Publish"}
              </button>
            )}
            {post?.live && (
              <button
                className="studio-link"
                value="withdraw"
                formNoValidate
                disabled={busy || uploadingLogo}
              >
                Unpublish
              </button>
            )}
            {!post && (
              <p className="text-sm">Save a draft before publishing.</p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
