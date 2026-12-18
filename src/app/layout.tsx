import type { Metadata } from "next";
import { Instrument_Sans, IBM_Plex_Sans_Arabic, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import AuthContext from "./context/AuthContext";

const ui = Instrument_Sans({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "WaslMed",
  description: "Your medical record, kept by you and shown to a doctor in one scan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ui.variable} ${display.variable} ${arabic.variable} antialiased`}>
        <AuthContext>
          {children}
        </AuthContext>
      </body>
    </html>
  );
}
