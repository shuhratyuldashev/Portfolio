import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/Theme-Provider";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shuhratyuldashev.dev"),
  title: {
    default: "Shuhrat Yuldashev — Fullstack Developer",
    template: "%s | Shuhrat Yuldashev",
  },
  description:
    "Fullstack developer specializing in React, Next.js, Node.js, and modern web technologies. Building fast, scalable, and beautiful web applications.",
  keywords: [
    "Shuhrat Yuldashev",
    "Fullstack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Tashkent",
    "Uzbekistan",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Shuhrat Yuldashev", url: "https://shuhratyuldashev.dev" }],
  creator: "Shuhrat Yuldashev",
  publisher: "Shuhrat Yuldashev",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shuhratyuldashev.dev",
    siteName: "Shuhrat Yuldashev Portfolio",
    title: "Shuhrat Yuldashev — Fullstack Developer",
    description:
      "Fullstack developer specializing in React, Next.js, Node.js, and modern web technologies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shuhrat Yuldashev — Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shuhrat Yuldashev — Fullstack Developer",
    description:
      "Fullstack developer specializing in React, Next.js, Node.js, and modern web technologies.",
    images: ["/og-image.png"],
    creator: "@shuhratyuldashev",
  },
  alternates: {
    canonical: "https://shuhratyuldashev.dev",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={nunito.variable}>
      <ThemeProvider
        attribute="class"
        themes={["light", "dark"]}
        defaultTheme="dark"
        enableSystem
      >
        <body className="font-outfit dark:bg-black dark:text-white antialiased overflow-x-hidden">
          {children}
        </body>
      </ThemeProvider>
    </html>
  );
}
