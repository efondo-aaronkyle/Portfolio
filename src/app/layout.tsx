import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kyleefondo.dev"),
  title: {
    default: "Kyle Efondo — Portfolio",
    template: "%s — Kyle Efondo",
  },
  description:
    "Portfolio of Aaron Kyle Efondo — Full-Stack Software Engineer crafting clean, resilient, and accessible web systems with React, Next.js, and TypeScript.",
  keywords: [
    "Software Engineer",
    "Web Developer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Aaron Kyle Efondo",
    "Philippines Web Developer",
  ],
  authors: [{ name: "Aaron Kyle Efondo", url: "https://github.com/efondo-aaronkyle" }],
  creator: "Aaron Kyle Efondo",
  openGraph: {
    title: "Kyle Efondo — Portfolio",
    description:
      "Crafting modern, accessible, and high-performance web applications with React, Next.js, and TypeScript.",
    url: "https://kyleefondo.dev",
    siteName: "Kyle Efondo — Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyle Efondo — Portfolio",
    description:
      "Full-Stack Software Engineer crafting clean, resilient, and accessible web experiences.",
    creator: "@efondo-aaronkyle",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground antialiased"
      >
        {/* Skip to Main Content Link for Keyboard Accessibility (WCAG 2.1 AA) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-md focus:ring-2 focus:ring-ring focus:outline-none"
        >
          Skip to main content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SoundProvider>
            <TooltipProvider delay={100}>
              {children}
            </TooltipProvider>
            <Toaster position="top-right" />
          </SoundProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
