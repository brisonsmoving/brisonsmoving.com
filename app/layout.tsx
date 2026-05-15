import type { Metadata } from "next";
import { Alfa_Slab_One, DM_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Brison's Moving & Junk Removal | Affordable Moving Services Near Alpharetta, GA",
  description:
    "Fast, reliable moving and junk removal services near Alpharetta, GA. Local moves, cleanouts, and hauling with a personal touch. Free quotes.",
  openGraph: {
    title: "Brison's Moving & Junk Removal",
    description:
      "Fast, reliable moving and junk removal services near Alpharetta, GA. Local moves, cleanouts, and hauling with a personal touch. Free quotes.",
    siteName: "Brison's Moving & Junk Removal",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-pt-20 scroll-smooth">
      <body className={`${bodyFont.className} ${displayFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
