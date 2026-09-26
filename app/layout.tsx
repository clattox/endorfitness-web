import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import CookieBanner from "./components/CookieBanner";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// METADATOS PERSONALIZADOS PARA SEO
export const metadata: Metadata = {
  metadataBase: new URL('https://endorfitness.cl'),
  title: 'Endorfitness | Entrenamiento Inteligente en Cañete',
  description: 'Estudio de entrenamiento funcional, personalizado y kickboxing en Cañete. Potencia tu mente y entrena tu cuerpo con expertos.',
  keywords: ['Gimnasio Cañete', 'Kickboxing Cañete', 'Entrenamiento Funcional', 'Endorfitness'],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Endorfitness Cañete',
    description: 'Entrenamiento de alto rendimiento y bienestar.',
    images: [
      {
        url: '/Images/gym-hero1.jpeg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'es_CL',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es" // Cambiado a español para mejorar el posicionamiento local
    >
      <body className={`${spaceGrotesk.variable} ${inter.variable}`}>
        <CookieBanner />
        {children}
      </body>
    </html>
  );
}
