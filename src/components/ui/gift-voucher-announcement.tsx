"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";

import { siteConfig } from "@/lib/site-data";

import { ButtonLink } from "./button-link";
import { SiteDialog } from "./site-dialog";

const storageKey = "lina-gift-voucher-seen";
let shownInPage = false;

function showVoucher(dialog: HTMLDialogElement | null) {
  if (!dialog || dialog.open) return;

  dialog.showModal();
  shownInPage = true;
  try {
    sessionStorage.setItem(storageKey, "1");
  } catch {
    // The in-memory flag still covers client-side navigation with storage blocked.
  }
}

export function GiftVoucherAnnouncement() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;

  useEffect(() => {
    if (shownInPage) return;

    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {
      // The announcement still works when storage is blocked.
    }

    showVoucher(dialogRef.current);
  }, []);

  return (
    <>
      <div className="gift-voucher-bar">
        <button
          ref={triggerRef}
          type="button"
          className="gift-voucher-bar__trigger"
          aria-haspopup="dialog"
          aria-controls={dialogId}
          onClick={() => showVoucher(dialogRef.current)}
        >
          Dárkové poukázky <span aria-hidden="true">→</span>
        </button>
      </div>

      <SiteDialog
        dialogRef={dialogRef}
        id={dialogId}
        labelledBy={titleId}
        describedBy={descriptionId}
        closeLabel="Zavřít nabídku dárkových poukázek"
        className="gift-voucher-dialog"
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
      >
        <div className="gift-voucher-dialog__copy">
          <p id={titleId} className="gift-voucher-dialog__title">Dárkové poukázky</p>
          <p id={descriptionId} className="gift-voucher-dialog__description">
            Darujte zážitek z lekce barre, pilates nebo reformeru v Lina Studio Opava.
          </p>
        </div>
        <Image
          src="/images/darkovy-poukaz.webp"
          alt="Vzor dárkového poukazu Lina Studio Opava s textem „Pohyb, který má smysl. Pocit, který zůstává.“"
          width={1748}
          height={1240}
          unoptimized
          className="gift-voucher-dialog__artwork"
        />
        <ButtonLink
          href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Dárkový poukaz")}`}
          variant="outline"
          className="gift-voucher-dialog__action"
        >
          Zeptat se na poukaz
        </ButtonLink>
      </SiteDialog>
    </>
  );
}
