"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import type { Asset } from "@/lib/cms/model";

async function compress(file: File, logo: boolean) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 12 * 1024 * 1024
  ) {
    throw Error("Choose a JPG, PNG or WebP up to 12 MB.");
  }
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  try {
    for (const size of logo ? [256] : [1800, 1344, 960]) {
      const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas
        .getContext("2d")!
        .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((ok) =>
        canvas.toBlob(ok, "image/webp", logo ? 0.94 : 0.84),
      );
      if (blob?.type === "image/webp" && blob.size <= 786432) return blob;
    }
  } finally {
    bitmap.close();
  }
  throw Error("Try a smaller image in a browser that supports WebP export.");
}

export async function uploadImage(file: File, alt: string, logo = false): Promise<Asset> {
  const body = await compress(file, logo);
  const res = await fetch("/admin/action", {
    method: "POST",
    headers: { "x-image-alt": encodeURIComponent(alt) },
    body,
  });
  if (!res.ok)
    throw Error(
      res.status === 401
        ? "Sign in again before uploading."
        : "Upload failed. Check the image and retry.",
    );
  return { id: (await res.json()).id, alt };
}

export function Media({
  assets,
  selected,
  change,
  onUpload,
}: {
  assets: Asset[];
  selected?: Asset[];
  change?: (assets: Asset[]) => void;
  onUpload?: (asset: Asset) => void;
}) {
  const [added, setAdded] = useState<Asset[]>([]);
  const items = [...added, ...assets];
  const [file, setFile] = useState<File>();
  const input = useRef<HTMLInputElement>(null);
  const [alt, setAlt] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  function toggle(asset: Asset) {
    if (!selected || !change) return;
    if (selected.some((i) => i.id === asset.id))
      change(selected.filter((i) => i.id !== asset.id));
    else if (selected.length < 8) change([...selected, asset]);
  }
  async function upload() {
    if (!file || !alt.trim()) return;
    setBusy(true);
    setError("");
    try {
      const asset = await uploadImage(file, alt.trim());
      if (onUpload) onUpload(asset);
      else setAdded((prev) => [asset, ...prev]);
      toggle(asset);
      setAlt("");
      setFile(undefined);
      if (input.current) input.current.value = "";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not upload this image.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <p className="text-sm">
        Upload approved screenshots or photos up to 12 MB. Images stay private
        until used in a published entry.
      </p>
      <div className="flex flex-wrap items-end gap-4">
        <label className="min-w-0 flex-1 basis-52">
          Image
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            className="studio-input file:mr-3 file:cursor-pointer file:font-semibold file:text-brand-iris"
            onChange={(e) => setFile(e.target.files?.[0])}
          />
        </label>
        <label className="min-w-0 flex-1 basis-52">
          Alt text
          <input
            className="studio-input"
            maxLength={180}
            placeholder="Describe what’s visible"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            disabled={busy}
          />
        </label>
        <button
          className="studio-btn"
          type="button"
          onClick={upload}
          disabled={busy || !file || !alt.trim()}
        >
          <Upload size={17} /> {busy ? "Uploading…" : "Upload"}
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {selected && (
        <p className="text-sm">
          Select up to eight images in display order. The first is the cover.{" "}
          {selected.length} selected.
        </p>
      )}
      <MediaGrid
        items={items}
        selected={selected}
        onSelect={change ? toggle : undefined}
      />
    </div>
  );
}

export function MediaGrid({ items, selected, onSelect }: {
  items: Asset[];
  selected?: Asset[];
  onSelect?: (asset: Asset) => void;
}) {
  return (
    <ul className="grid max-h-[32rem] grid-cols-[repeat(auto-fit,minmax(min(11rem,100%),1fr))] gap-4 overflow-y-auto p-1.5">
      {items.map((asset) => {
        const index = selected?.findIndex((a) => a.id === asset.id) ?? -1;
        const image = (
          <>
            <Image
              unoptimized
              src={"/media/" + asset.id + "?preview=1"}
              alt={asset.alt}
              width={400}
              height={250}
              className="aspect-[8/5] w-full rounded-lg bg-brand-surface object-contain"
            />
            <span className="block p-2 text-sm wrap-anywhere">
              {index >= 0 && <strong>{index + 1} · </strong>}
              {asset.alt}
            </span>
          </>
        );
        return (
          <li key={asset.id} className="max-w-sm">
            {onSelect ? (
              <button
                type="button"
                className="w-full cursor-pointer rounded-xl border border-brand-border p-1 text-left aria-pressed:border-brand-iris aria-pressed:bg-brand-lilac"
                onClick={() => onSelect(asset)}
                aria-pressed={index >= 0}
                disabled={index < 0 && selected?.length === 8}
              >
                {image}
              </button>
            ) : (
              <a
                href={"/media/" + asset.id + "?preview=1"}
                target="_blank"
                rel="noopener"
              >
                {image}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
