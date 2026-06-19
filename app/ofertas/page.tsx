import type { Metadata } from 'next';
import { Suspense } from 'react';
import ProductsList from '@/components/ProductsList';

export const metadata: Metadata = {
  title: "Ofertas Especiales",
  description: "Aprovecha nuestras ofertas exclusivas en productos naturales de Catamarca. Descuentos en productos premium y más.",
  keywords: ["ofertas", "descuentos", "promociones", "cactus catamarca", "Catamarca"],
  openGraph: {
    title: "Ofertas Especiales | Cactus Catamarca",
    description: "Aprovecha nuestras ofertas exclusivas en productos naturales de Catamarca.",
    url: "https://cactuscatamarca.com/ofertas",
  },
  twitter: {
    title: "Ofertas Especiales | Cactus Catamarca",
    description: "Aprovecha nuestras ofertas exclusivas en productos naturales de Catamarca.",
  },
};

export default function OfertasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Cargando...</div>}>
      <ProductsList />
    </Suspense>
  );
}
