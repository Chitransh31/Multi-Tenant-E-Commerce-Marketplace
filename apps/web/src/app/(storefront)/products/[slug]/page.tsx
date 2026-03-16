import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
  // TODO: Fetch from API when backend is connected
  // const res = await fetch(`${API_URL}/products/${slug}`, { next: { revalidate: 300 } });
  return null;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: slug,
    description: `Buy ${slug} from our marketplace`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container-page py-8">
      <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Product: {slug}</h1>
        <p className="mt-2 text-gray-600">Product detail page will be built in Phase 2</p>
      </div>
    </div>
  );
}
