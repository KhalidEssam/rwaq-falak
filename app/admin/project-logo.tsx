"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { type Asset } from "@/lib/cms/model";
import { projectLogo } from "@/lib/cms/media";
import { MediaGrid, uploadImage } from "./media";

export function ProjectLogo({
  slug, title, initial, assets, onUpload, uploading, setUploading, dirty,
}: {
  slug: string;
  title: string;
  initial?: string;
  assets: Asset[];
  onUpload: (asset: Asset) => void;
  uploading: boolean;
  setUploading: (busy: boolean) => void;
  dirty: () => void;
}) {
  const [logo, setLogo] = useState(initial ?? "");
  const [choosing, setChoosing] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLButtonElement>(null);
  const src = projectLogo(slug, logo, true);

  function choose(value: string) {
    setLogo(value);
    setChoosing(false);
    setError("");
    dirty();
  }

  async function upload(file: File) {
    setUploading(true);
    setError("");
    setChoosing(false);
    try {
      const asset = await uploadImage(file, (title.trim() || "Project") + " logo", true);
      onUpload(asset);
      choose(asset.id);
    } catch (err) {
      setError(err instanceof Error && !(err instanceof DOMException)
        ? err.message : "Choose a valid JPG, PNG or WebP image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <section aria-labelledby="logo-heading" className="studio-panel pt-4">
      <input name="logo" type="hidden" value={logo} />
      <h2 id="logo-heading" className="text-base font-bold">Project logo</h2>
      <p className="mt-1 text-sm">
        Publish to update the homepage’s Clients and products carousel.
        The cover and gallery stay separate.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-5">
        <div className="grid w-36 shrink-0 justify-items-center gap-2 rounded-xl bg-brand-surface px-2 py-4 text-center text-sm font-semibold">
          {src ? (
            <Image src={src} alt="Project logo preview" width={56} height={56}
              unoptimized className="size-14 rounded-[23%] object-contain" />
          ) : (
            <span aria-hidden className="grid size-14 place-items-center rounded-xl bg-brand-lilac text-2xl text-brand-iris">
              {title.trim().slice(0, 1) || "?"}
            </span>
          )}
          <span dir="auto" className="max-w-full wrap-anywhere">{title || "Project name"}</span>
        </div>
        <div className="min-w-0 flex-1 basis-72">
          <input hidden type="file" ref={input} aria-label="Project logo file"
            accept="image/png,image/webp,image/jpeg"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void upload(file);
            }}
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button type="button" className="studio-btn" disabled={uploading}
              onClick={() => input.current?.click()}>
              <Upload size={17} aria-hidden />
              {uploading ? "Uploading…" : src ? "Replace logo" : "Upload logo"}
            </button>
            {!!assets.length && (
              <button ref={picker} type="button" className="studio-link" disabled={uploading}
                aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>
                {choosing ? "Close library" : "Choose from media"}
              </button>
            )}
            {src && (
              <button type="button" className="studio-link" disabled={uploading}
                onClick={() => choose("none")}>Remove logo</button>
            )}
            {logo && projectLogo(slug) && (
              <button type="button" className="studio-link" disabled={uploading}
                onClick={() => choose("")}>Restore original logo</button>
            )}
          </div>
          <p className="mt-2 text-sm">PNG, WebP or JPG up to 12 MB. Square logos work best.</p>
          <p role="status" className="text-sm">
            {uploading ? "Preparing logo…" : !src ? "The carousel will show the project initial."
              : logo ? "Media library logo selected." : "Using the original logo."}
          </p>
          {error && <p role="alert" className="mt-2 text-sm font-semibold">{error}</p>}
        </div>
      </div>
      {choosing && (
        <div className="mt-4">
          <MediaGrid items={assets} selected={assets.filter((item) => item.id === logo)}
            onSelect={(item) => {
              choose(item.id);
              picker.current?.focus();
            }}
          />
        </div>
      )}
    </section>
  );
}
