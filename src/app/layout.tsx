import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sorsco.in"),
  title: {
    default: "SÔRS CO — Software Development Studio",
    template: "%s · SÔRS CO",
  },
  description:
    "SÔRS CO is a product engineering studio. We design, build and scale web, mobile and cloud software for ambitious teams — with senior engineers from day one.",
  keywords: [
    "software development",
    "web development",
    "app development",
    "product engineering",
    "MVP development",
    "cloud devops",
  ],
  openGraph: {
    title: "SÔRS CO — Software Development Studio",
    description:
      "We design, build and scale web, mobile and cloud software for ambitious teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
