import type { ReactNode } from "react";

import { GiftVoucherAnnouncement } from "./gift-voucher-announcement";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <GiftVoucherAnnouncement />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
