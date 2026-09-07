import type { Metadata } from "next";
import { Lora, Urbanist } from "next/font/google";
import Script from "next/script";

import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://linastudio.cz"),
  title: {
    default: "Lina Studio Opava | Pilates, Barre a Reformer",
    template: "%s | Lina Studio Opava",
  },
  description:
    "Prostor pro vědomý pohyb, sílu a rovnováhu. Pilates, barre a reformer v Opavě.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs" className={`${urbanist.variable} ${lora.variable}`}>
      <body>
        {children}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1050343991321010');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1050343991321010&ev=PageView&noscript=1"
          />
        </noscript>
      </body>
    </html>
  );
}
