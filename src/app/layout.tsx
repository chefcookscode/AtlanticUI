import type { Metadata } from "next";
import { Geist, Geist_Mono, Kalam } from "next/font/google";
import "./globals.css";

const lightScript = Kalam({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-light-script",
  preload: false,
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AtlanticUI — Animated Components",
  description:
    "Beautiful, reusable React components with fluid animations, built with Tailwind CSS and Framer Motion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${lightScript.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          "try { if (localStorage.getItem('atlanticui-theme') === 'light') document.documentElement.dataset.theme = 'light'; } catch {}"
        }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
