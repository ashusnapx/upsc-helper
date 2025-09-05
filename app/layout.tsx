import type { Metadata } from "next";
import { Inter, Poppins, Merriweather, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

// Fonts — expose as CSS variables for Tailwind
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-merriweather",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-geist-mono",
});

// Metadata
export const metadata: Metadata = {
  title: {
    default: "MedhāWrite",
    template: "%s | MedhāWrite",
  },
  description:
    "Practice UPSC Mains essays with word-limit discipline, AI fact-checks for numbers, and smart placement tips for quotes and data.",
  keywords: [
    "UPSC",
    "UPSC Mains",
    "Essay Practice",
    "Fact Check",
    "IAS",
    "Framer Motion",
    "Next.js",
  ],
  authors: [{ name: "Ashutosh", url: "https://github.com/ashutosh" }],
  creator: "Ashutosh",
  metadataBase: new URL("https://medhawrite.example.com"),
  openGraph: {
    title: "MedhāWrite",
    description:
      "Practice UPSC Mains essays with AI-powered analysis, fact-checks, and structured feedback.",
    url: "https://medhawrite.example.com",
    siteName: "MedhāWrite",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MedhāWrite — UPSC Essay Practice",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MedhāWrite",
    description:
      "UPSC Mains essay practice with AI fact-checks, limits, and placement tips.",
    images: ["/og-image.png"],
    creator: "@yourhandle",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang='en'
      dir='ltr'
      className={`${inter.variable} ${poppins.variable} ${merriweather.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className='flex flex-col min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100 transition-colors'>
        <ThemeProvider
          attribute='class'
          defaultTheme='dark'
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className='flex-1 container mx-auto px-4 py-4 pt-20'>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
