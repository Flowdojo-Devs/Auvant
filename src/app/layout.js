import "./globals.css";

import SiteShell from "@/components/layout/SiteShell";

import { SanityLive } from "@/sanity/lib/live";

import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import localFont from "next/font/local";

export const metadata = {
  title: "Auvant",
  description: "AI-powered capital advisory for enterprise finance.",
};


// Fonts: self-hosted from src/fonts.
const geist = localFont({
  src: [
    { path: "../fonts/Geist-Light.woff2", weight: "300" },
    { path: "../fonts/Geist-Regular.woff2", weight: "400" },
    { path: "../fonts/Geist-Medium.woff2", weight: "500" },
    { path: "../fonts/Geist-SemiBold.woff2", weight: "600" },
    { path: "../fonts/Geist-Bold.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-geist",
});

const hedvig = localFont({
  src: "../fonts/HedvigLettersSerif18pt-Regular.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-hedvig",
});

export default async function RootLayout({ children }) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} ${hedvig.variable}`}>
      <body>
        <SiteShell>
          {children}
        </SiteShell>
        <SanityLive includeDrafts={isDraftMode} />
        {isDraftMode ? <VisualEditing /> : null}
      </body>
    </html>
  );
}
