import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: "Inicio",
  description: "Cactus Catamarca: Tienda online de productos naturales de Catamarca. Envíos a todo el país.",
  openGraph: {
    title: "Inicio | Cactus Catamarca",
    description: "Cactus Catamarca: Tienda online de productos naturales de Catamarca. Envíos a todo el país.",
    url: "https://cactuscatamarca.com",
  },
  twitter: {
    title: "Inicio | Cactus Catamarca",
    description: "Cactus Catamarca: Tienda online de productos naturales de Catamarca. Envíos a todo el país.",
  },
};

export default function Home() {
  return <HomeClient />;
}