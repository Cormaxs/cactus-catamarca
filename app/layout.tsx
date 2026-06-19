import type { Metadata } from "next";
import { Poppins, Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { CartFavoritesProvider } from "@/contexts/CartFavoritesContext";
import { DataProvider } from "@/contexts/DataContext";
import WhatsAppButton from "@/components/WhatsAppButton";

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cactuscatamarca.com'),
  title: {
    default: "Cactus Catamarca - Productos naturales de Catamarca",
    template: "%s | Cactus Catamarca",
  },
  description: "Descubre nuestros productos naturales de Catamarca. Envíos a todo el país.",
  keywords: ["cactus", "Catamarca", "productos naturales", "tienda online"],
  authors: [{ name: "Cactus Catamarca" }],
  creator: "Cactus Catamarca",
  publisher: "Cactus Catamarca",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Cactus Catamarca",
    title: "Cactus Catamarca - Productos naturales de Catamarca",
    description: "Descubre nuestros productos naturales de Catamarca. Envíos a todo el país.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cactus Catamarca - Productos naturales de Catamarca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@cactuscatamarca",
    creator: "@cactuscatamarca",
    title: "Cactus Catamarca - Productos naturales de Catamarca",
    description: "Descubre nuestros productos naturales de Catamarca. Envíos a todo el país.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.webp",
    apple: "/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} ${montserrat.variable} ${inter.variable} font-inter`}>
        <DataProvider>
          <CartFavoritesProvider>
            {children}
            <WhatsAppButton />
          </CartFavoritesProvider>
        </DataProvider>
      </body>
    </html>
  );
}
