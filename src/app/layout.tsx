import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  icons: { icon: "/logo.png" },
  title: "NIVRA | Digital Atelier & Luxury Formals",
  description: "Bespoke couture crafted in Soft Ivory, Dusty Rose, Muted Mauve, and Deep Plum.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head><link rel="stylesheet" href="/nivra.css" /></head>
      <body className="bg-[#F7F0EC] text-[#563B43] font-sans antialiased selection:bg-[#A87578] selection:text-[#F7F0EC]">
        {children}
      </body>
    </html>
  );
}
