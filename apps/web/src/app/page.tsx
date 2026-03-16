import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-page py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Your Multi-Vendor Marketplace
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100">
              Discover products from trusted vendors. Shop with confidence across multiple stores in
              a single checkout experience.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/products"
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-sm hover:bg-primary-50 transition-colors"
              >
                Browse Products
              </Link>
              <Link
                href="/register"
                className="text-sm font-semibold leading-6 text-white hover:text-primary-100"
              >
                Become a Vendor <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Shop With Us
            </h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
            <FeatureCard
              title="Multi-Vendor Shopping"
              description="Browse products from multiple trusted vendors and checkout in one seamless transaction."
            />
            <FeatureCard
              title="Secure Payments"
              description="Powered by Stripe for secure, reliable payment processing with buyer protection."
            />
            <FeatureCard
              title="Fast Delivery"
              description="Direct shipping from vendors means faster delivery and better service."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-8 text-center">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-3 text-sm text-gray-600">{description}</p>
    </div>
  );
}
