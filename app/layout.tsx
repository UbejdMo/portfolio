import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { person } from "@/lib/data";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Grain } from "@/components/grain";
import { CommandMenu } from "@/components/command-menu";
import { ScrollToTop } from "@/components/scroll-to-top";
import { Toaster } from "@/components/toaster";

const SITE_URL = "https://ubejd-morina.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${person.name} — ${person.role}`,
    template: `%s · ${person.name}`,
  },
  description:
    "Full-Stack Developer and Computer Science graduate building thoughtful, fast web applications with React, TypeScript, FastAPI, and PostgreSQL.",
  keywords: [
    "Ubejd Morina",
    "Full-Stack Developer",
    "React",
    "TypeScript",
    "FastAPI",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: person.name }],
  creator: person.name,
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${person.name} — ${person.role}`,
    description:
      "Full-Stack Developer building thoughtful, fast web applications.",
    siteName: person.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — ${person.role}`,
    description:
      "Full-Stack Developer building thoughtful, fast web applications.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionProvider>
            <Grain />
            <Nav />
            <CommandMenu />
            <main className="flex-1">{children}</main>
            <Footer />
            <ScrollToTop />
            <Toaster />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
