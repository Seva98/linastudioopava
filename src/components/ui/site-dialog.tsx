"use client";

import type { ReactNode, RefObject } from "react";

import { cn } from "@/lib/cn";

type SiteDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  id?: string;
  labelledBy: string;
  describedBy?: string;
  closeLabel: string;
  className?: string;
  onClose: () => void;
  children: ReactNode;
};

export function SiteDialog({
  dialogRef, id, labelledBy, describedBy, closeLabel, className, onClose, children,
}: SiteDialogProps) {
  return (
    <dialog
      ref={dialogRef}
      id={id}
      className={cn("site-dialog", className)}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="site-dialog__panel">
        <button
          type="button"
          className="site-dialog__close"
          aria-label={closeLabel}
          onClick={() => dialogRef.current?.close()}
        >
          <span aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
