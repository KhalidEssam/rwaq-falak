"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Asset } from "@/lib/cms/model";
import styles from "./Portfolio.module.css";

export function Gallery({
  images,
  preview,
}: {
  images: Asset[];
  preview: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = images[index]!;
  const source = "/media/" + image.id + (preview ? "?preview=1" : "");
  const move = (step: number) =>
    setIndex((n) => (n + step + images.length) % images.length);
  const controls = images.length > 1 && (
    <div className={styles.controls}>
      <button
        type="button"
        disabled={!ready}
        onClick={() => move(-1)}
        aria-label="Previous screenshot"
      >
        <ArrowLeft size={20} />
      </button>
      <span>
        {index + 1} / {images.length}
      </span>
      <button
        type="button"
        disabled={!ready}
        onClick={() => move(1)}
        aria-label="Next screenshot"
      >
        <ArrowRight size={20} />
      </button>
    </div>
  );
  return (
    <section
      className={styles.gallery}
      aria-label="Project screenshots"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <figure>
        <button
          type="button"
          disabled={!ready}
          className={styles.stage}
          aria-label="Enlarge screenshot"
          onClick={() => dialog.current?.showModal()}
        >
          <Image
            key={source}
            src={source}
            unoptimized
            alt={image.alt}
            width={1480}
            height={900}
            loading="eager"
          />
          <span>
            <Expand size={21} />
          </span>
        </button>
        <figcaption>
          <p aria-live="polite" aria-atomic="true">
            {image.alt}
          </p>
          {controls}
        </figcaption>
      </figure>
      <dialog
        ref={dialog}
        aria-label="Enlarged project screenshot"
        className={styles.viewer}
      >
        <div>
          {controls}
          <button
            type="button"
            aria-label="Close screenshot"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} />
          </button>
        </div>
        <Image
          src={source}
          unoptimized
          alt={image.alt}
          width={1480}
          height={900}
        />
      </dialog>
    </section>
  );
}
