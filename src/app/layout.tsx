import type { Metadata, Viewport } from "next";
import { Nunito, Baloo_Bhaijaan_2 } from "next/font/google";
import "./globals.css";
import AuthContext from "./context/AuthContext";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL, pageMeta } from "@/lib/seo";

const ui = Nunito({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const arabic = Baloo_Bhaijaan_2({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["600", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...pageMeta(HOME_TITLE, HOME_DESCRIPTION),
};

export const viewport: Viewport = { themeColor: "#3DB64B" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  alternateName: "وصل",
  url: SITE_URL,
  description: HOME_DESCRIPTION,
  applicationCategory: "HealthApplication",
  operatingSystem: "Web",
  inLanguage: "en",
  image: `${SITE_URL}/og.jpg`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ui.variable} ${arabic.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <AuthContext>
          {children}
        </AuthContext>
      </body>
    </html>
  );
}
