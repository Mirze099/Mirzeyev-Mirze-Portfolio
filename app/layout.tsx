import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geist = Geist({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Mirze Mirzeyev — Full-Stack Developer",
  description:
    "Full-stack developer in Baku, Azerbaijan. Explore my work on Tebila ERP, education platforms and online stores using React, Next.js and Node.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.className} data-scroll-behavior="smooth">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
