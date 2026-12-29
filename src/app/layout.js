import "./globals.css";

import SiteShell from "@/components/layout/SiteShell";

import localFont from "next/font/local";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.auvantcapital.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Auvant - AI-powered capital advisory for enterprise finance",
  description:
    "Auvant pairs senior finance partners with one live capital model, so CFOs can test scenarios, answer the board and decide with confidence.",
  openGraph: {
    siteName: "Auvant",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary" },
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} ${hedvig.variable}`}>
      <body>
        <SiteShell>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
