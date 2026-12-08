import type { Metadata, Viewport } from "next";
import { Bowlby_One, Righteous, Sansita_Swashed } from "next/font/google";
import "./globals.css";

const sansita = Sansita_Swashed({ subsets: ["latin"], variable: "--font-sansita", display: "swap" });
const bowlby = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-bowlby", display: "swap" });
const righteous = Righteous({ weight: "400", subsets: ["latin"], variable: "--font-righteous", display: "swap" });

export const metadata: Metadata = {
  title: "TOP OF THE DOME",
  description: "The psychedelic party guessing game. Phone on your forehead, friends shout clues, tilt to score.",
  applicationName: "Top of the Dome",
  appleWebApp: {
    capable: true,
    title: "Top of the Dome",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#3DB5B0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [sansita.variable, bowlby.variable, righteous.variable].join(" ");
  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
