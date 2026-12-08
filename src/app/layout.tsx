import type { Metadata, Viewport } from "next";
import { Bungee, Bungee_Shade, Fraunces, Righteous, Lilita_One } from "next/font/google";
import "./globals.css";

const bungee = Bungee({ weight: "400", subsets: ["latin"], variable: "--font-bungee", display: "swap" });
const bungeeShade = Bungee_Shade({ weight: "400", subsets: ["latin"], variable: "--font-bungee-shade", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});
const righteous = Righteous({ weight: "400", subsets: ["latin"], variable: "--font-righteous", display: "swap" });
const lilita = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-lilita", display: "swap" });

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
  themeColor: "#593B8F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [bungee.variable, bungeeShade.variable, fraunces.variable, righteous.variable, lilita.variable].join(" ");
  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
