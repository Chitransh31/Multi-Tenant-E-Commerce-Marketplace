import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse all products from our trusted vendors',
};

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    sort?: string;
    q?: string;
  }>;
}

async function getProducts(params: {
  page?: string;
  category?: string;
  sort?: string;
  q?: string;
}) {
  // TODO: Fetch from API when backend is connected
  // const res = await fetch(`${API_URL}/products?page=${params.page || 1}&...`, { next: { revalidate: 60 } });
  return {
    products: [],
    total: 0,
    page: Number(params.page) || 1,
    totalPages: 0,
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const { products, total, page, totalPages } = await getProducts(params);

  return (
    <div className="container-page py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="mt-2 text-gray-600">{total} products available</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Categories</h3>
              <div className="mt-3 space-y-2">
                <p className="text-sm text-gray-500">Categories will appear here</p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Price Range</h3>
              <div className="mt-3 space-y-2">
                <p className="text-sm text-gray-500">Price filter coming soon</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {products.length === 0 ? (
            <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
              <h3 className="text-lg font-medium text-gray-900">No products yet</h3>
              <p className="mt-2 text-sm text-gray-600">
                Products will appear here once vendors add them.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {/* Product cards will be rendered here */}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-8 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/products?page=${p}`}
                  className={`rounded-lg px-4 py-2 text-sm ${
                    p === page
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {p}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
