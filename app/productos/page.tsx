import type { Metadata } from 'next';
import { Suspense } from 'react';
import ProductsList from '@/components/ProductsList';

export const metadata: Metadata = {
  title: "Todos los Productos",
  description: "Descubre nuestra selección completa de productos naturales de Catamarca.",
  keywords: ["productos", "cactus catamarca", "Catamarca"],
  openGraph: {
    title: "Todos los Productos | Cactus Catamarca",
    description: "Descubre nuestra selección completa de productos naturales de Catamarca.",
    url: "https://cactuscatamarca.com/productos",
  },
  twitter: {
    title: "Todos los Productos | Cactus Catamarca",
    description: "Descubre nuestra selección completa de productos naturales de Catamarca.",
  },
};

export default function ProductosPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Cargando...</div>}>
      <ProductsList />
    </Suspense>
  );
}
