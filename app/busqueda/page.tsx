import type { Metadata, ResolvingMetadata } from 'next';
import { Suspense } from 'react';
import ProductsList from '@/components/ProductsList';

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await searchParams;
  const query = params.q;
  
  if (typeof query === 'string' && query.trim()) {
    return {
      title: `Resultados para "${query}" | Cactus Catamarca`,
      description: `Busca productos como "${query}". Encuentra productos naturales de Catamarca en Cactus Catamarca.`,
      keywords: [query, "busqueda", "productos", "cactus catamarca"],
      openGraph: {
        title: `Resultados para "${query}" | Cactus Catamarca`,
        description: `Busca productos como "${query}". Encuentra productos naturales de Catamarca en Cactus Catamarca.`,
        url: `https://cactuscatamarca.com/busqueda?q=${encodeURIComponent(query)}`,
      },
      twitter: {
        title: `Resultados para "${query}" | Cactus Catamarca`,
        description: `Busca productos como "${query}". Encuentra productos naturales de Catamarca en Cactus Catamarca.`,
      },
    };
  }
  
  return {
    title: "Busqueda | Cactus Catamarca",
    description: "Busca productos en Cactus Catamarca. Encuentra productos naturales de Catamarca.",
  };
}

export default function BusquedaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Cargando...</div>}>
      <ProductsList />
    </Suspense>
  );
}
