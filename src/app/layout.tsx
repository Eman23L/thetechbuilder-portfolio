import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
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
  themeColor: "#fbf8f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
