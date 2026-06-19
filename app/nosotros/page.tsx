import type { Metadata } from 'next';
import NosotrosClient from './NosotrosClient';

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce Cactus Catamarca. Empresa familiar dedicada al cultivo y comercialización de productos naturales desde Catamarca con más de 10 años de experiencia.",
  keywords: ["nosotros", "Cactus Catamarca", "empresa familiar", "Catamarca", "productos naturales"],
  openGraph: {
    title: "Nosotros | Cactus Catamarca",
    description: "Conoce Cactus Catamarca. Empresa familiar dedicada al cultivo y comercialización de productos naturales desde Catamarca.",
    url: "https://cactuscatamarca.com/nosotros",
  },
  twitter: {
    title: "Nosotros | Cactus Catamarca",
    description: "Conoce Cactus Catamarca. Empresa familiar dedicada al cultivo y comercialización de productos naturales.",
  },
};

export default function NosotrosPage() {
  return <NosotrosClient />;
}