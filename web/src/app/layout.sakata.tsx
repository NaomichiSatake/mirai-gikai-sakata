import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site.config";
import { TextSizeScaleInitializer } from "@/lib/text-size/initializer";
import "./globals.css";

const publicUrl =
  process.env.NEXT_PUBLIC_WEB_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(publicUrl && { metadataBase: new URL(publicUrl) }),
  title: siteConfig.siteName,
  description: siteConfig.siteDescription,
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sakata/kura-icon.png`, apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sakata/kura-icon.png` },
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sakata/manifest.webmanifest`,
  openGraph: {
    siteName: siteConfig.siteName,
    ...(publicUrl && {
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sakata/sankyo.jpg`,
          width: 1672,
          height: 941,
          alt: "山居倉庫とケヤキ並木の水彩画風イラスト",
        },
      ],
    }),
  },
};

export const viewport: Viewport = { themeColor: "#fcf6eb" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="antialiased">
        <TextSizeScaleInitializer />
        {children}
      </body>
    </html>
  );
}
