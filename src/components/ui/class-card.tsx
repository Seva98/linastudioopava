"use client";

import Image from "next/image";
import { useId, useRef } from "react";

import type { ClassItem } from "@/lib/site-data";

import { MediaFrame } from "./media-frame";
import { SiteDialog } from "./site-dialog";

type ClassCardProps = ClassItem;

function MovementMark() {
  return (
    <span className="movement-mark" aria-hidden="true">
      <Image src="/brand/lina-symbol.svg" alt="" width={529} height={488} />
    </span>
  );
}

export function ClassCard({ title, description, image, alt, details }: ClassCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  return (
    <article className="class-card">
      <div className="class-card__visual">
        <MediaFrame src={image} alt={alt} className="class-card__media" sizes="(max-width: 768px) 82vw, (max-width: 960px) 44vw, 24vw" />
        <MovementMark />
      </div>
      <div className="class-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <button ref={triggerRef} type="button" className="arrow-link class-card__more" onClick={() => dialogRef.current?.showModal()}>
          <span>Objevit více</span>
          <svg aria-hidden="true" viewBox="0 0 38 12">
            <path d="M0 6h35M30 1l5 5-5 5" />
          </svg>
        </button>
      </div>
      <SiteDialog
        dialogRef={dialogRef}
        className="class-dialog"
        labelledBy={titleId}
        closeLabel={`Zavřít detail lekce ${title}`}
        onClose={() => triggerRef.current?.focus()}
      >
        <p className="class-dialog__eyebrow">Naše lekce</p>
        <h2 id={titleId}>{title}</h2>
        <div className="class-dialog__content">
          {details.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>
              {paragraph.map((part, partIndex) =>
                part.strong ? (
                  <strong key={partIndex}>{part.text}</strong>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                ),
              )}
            </p>
          ))}
        </div>
      </SiteDialog>
    </article>
  );
}
