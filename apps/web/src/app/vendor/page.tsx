export default function VendorDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Vendor Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome to your vendor portal.</p>

      {/* Stats Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Revenue" value="$0.00" />
        <StatCard title="Orders" value="0" />
        <StatCard title="Products" value="0" />
        <StatCard title="Pending Payouts" value="$0.00" />
      </div>

      {/* Recent Orders */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
        <div className="mt-4 rounded-lg border border-gray-200 p-8 text-center text-sm text-gray-500">
          No orders yet. They will appear here once customers make purchases.
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <p className="text-sm font-medium text-gray-600">{title}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
