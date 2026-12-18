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
  title: "NIVRA | Digital Atelier & Luxury Formals",
  description: "Bespoke couture and luxury formal wear crafted in dusty rose and soft ivory.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-[#FAF7F2] text-[#2B2625] font-sans antialiased selection:bg-[#C8968E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
