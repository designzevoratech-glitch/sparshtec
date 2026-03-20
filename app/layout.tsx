import type { Metadata } from "next";
import { Outfit as FontDisplay, JetBrains_Mono as FontMono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/cursor/CustomCursor";

const fontDisplay = FontDisplay({
  subsets: ["latin"],
  variable: "--font-display",
});

const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "SPARSHTec | Industrial Automation Excellence",
  description: "Premium B2B industrial automation solutions by SPARSHTec.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fontDisplay.variable} ${fontMono.variable} bg-bg text-text antialiased font-display`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
