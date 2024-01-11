import Script from "next/script";
import type { Metadata, Viewport } from "next";

import "./globals.css";
import Layout from "@/sections/layout";

//@ts-ignore
import favicon from "./favicon.svg?url";

export const metadata: Metadata = {
  title: "DuckChain",
  icons: [favicon.src],
  robots: "noindex, nofollow",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className="text-black font-[EXO2]">
        <Script
          async
          src="https://telegram.org/js/telegram-web-app.js?56"
          strategy="beforeInteractive"
        />

        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
