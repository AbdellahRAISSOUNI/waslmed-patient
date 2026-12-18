import type { Metadata } from "next";
import { Nunito, Baloo_Bhaijaan_2 } from "next/font/google";
import "./globals.css";
import AuthContext from "./context/AuthContext";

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
      <body className={`${ui.variable} ${arabic.variable} antialiased`}>
        <AuthContext>
          {children}
        </AuthContext>
      </body>
    </html>
  );
}
