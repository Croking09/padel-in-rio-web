import type { Metadata } from "next";
import { JetBrains_Mono, Montserrat } from "next/font/google";
import "./globals.css";

import Header from "@/app/_components/header";
import BottomTabBar from "@/app/_components/bottomBar";
import Footer from "@/app/_components/footer";
import { Toaster } from "@/shared/components/ui/sonner";
import AuthListener from "@/features/auth/components/auth-listener";
import { TooltipProvider } from "@/shared/components/ui/tooltip";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "Pádel in Río - Asociación de Pádel de Riotorto",
    template: "%s | Pádel in Río",
  },
  description: "Gestión de torneos y liga de Pádel in Río.",
  metadataBase: new URL(defaultUrl),
  openGraph: {
    title: "Pádel in Río",
    description: "Gestión de torneos y liga de Pádel in Río.",
    url: "https://www.padelinrio.com",
    siteName: "Pádel in Río",
    images: [
      {
        url: "/opengraph/default-opengraph.png",
        width: 1200,
        height: 630,
        alt: "Pádel in Río",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
};

const montserrat = Montserrat({
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${montserrat.className} ${jetbrainsMono.className}`}
    >
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#17253f" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link
          rel="icon"
          type="image/png"
          href="/icons/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/icons/favicon.svg" />
        <link rel="shortcut icon" href="/icons/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/icons/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="Pádel in Río" />
      </head>
      <body
        className={`${montserrat.className} antialiased min-h-dvh flex flex-col`}
      >
        <TooltipProvider>
          <AuthListener />
          <Toaster richColors position="top-right" />

          <Header />

          <main className="flex-1">{children}</main>

          <BottomTabBar />
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}
