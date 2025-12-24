import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import clsx from "clsx";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Developer Portfolio",
  description: "A 3D immersive portfolio utilizing Next.js, Three.js, and GSAP.",
};

import SceneWrapper from "@/components/Canvas/SceneWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={clsx(
          outfit.variable,
          inter.variable,
          "antialiased bg-gray-900 text-white selection:bg-indigo-500 selection:text-white"
        )}
      >
        <SceneWrapper />
        <SmoothScroll>
          <div className="relative z-10">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
