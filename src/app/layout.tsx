import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

const display = Sora({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thetechbuilder.co.uk"),
  title: {
    default: "The Tech Builder | Emmanuel Bamgbala, Software Engineer",
    template: "%s | The Tech Builder",
  },
  description:
    "Emmanuel Bamgbala, The Tech Builder: software engineer building web platforms, AI agents, automation tools, dashboards and mobile apps.",
  openGraph: {
    title: "The Tech Builder | Emmanuel Bamgbala",
    description:
      "Web platforms, AI agents, automation tools, dashboards and mobile apps, built and shipped.",
    url: "https://thetechbuilder.co.uk",
    siteName: "The Tech Builder",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">{children}</body>
    </html>
  );
}
