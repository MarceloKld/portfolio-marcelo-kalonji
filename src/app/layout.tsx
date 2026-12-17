import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { PreloaderProvider } from "@/components/providers/PreloaderProvider"; // NOUVEAU
import { Preloader } from "@/components/ui/Preloader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { NetworkStatus } from "@/components/ui/NetworkStatus";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marcelo K. — Concepteur & Développeur Web",
  description:
    "Je conçois, développe et déploie des solutions numériques performantes : sites, applications, API et bases de données. Kinshasa · Remote.",
  keywords: [
    "développeur web",
    "Laravel",
    "Next.js",
    "React",
    "Kinshasa",
    "Marcelo Kalonji",
  ],
  metadataBase: new URL("https://marcelotech.vercel.app"), // ← ton domaine tokkos réel
  icons: {
  icon: [
    { url: "/icon.svg", type: "image/svg+xml" },
    { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
  ],
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
},
  openGraph: {
    title: "Marcelo K. — Concepteur & Développeur Web",
    description:
      "Portfolio de Marcelo Kalonji Kashala. Sites web, applications sur mesure et solutions digitales pour entreprises.",
    url: "https://marcelotech.vercel.app",
    siteName: "Marcelo K.",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Marcelo K. — Portfolio développeur web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcelo K. — Concepteur & Développeur Web",
    description:
      "Sites web, applications et solutions digitales. Portfolio de Marcelo Kalonji Kashala.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <LanguageProvider>
            {/* PreloaderProvider doit englober À LA FOIS le Preloader
                ET le contenu de la page, pour qu'ils partagent le même signal */}
            <PreloaderProvider>
              <Preloader />
              <NetworkStatus />
              {children}
              <WhatsAppButton />
            </PreloaderProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}