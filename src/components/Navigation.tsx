import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Dashboard
            </Link>
            <Link href="/invoices" className="text-gray-600 hover:text-gray-900">
              Invoices
            </Link>
            <Link href="/company" className="text-gray-600 hover:text-gray-900">
              Company
            </Link>
            <Link href="/customers" className="text-gray-600 hover:text-gray-900">
              Customers
            </Link>
            <Link href="/items" className="text-gray-600 hover:text-gray-900">
              Items
            </Link>
            <Link href="/payments" className="text-gray-600 hover:text-gray-900">
              Payments
            </Link>
            <Link href="/vat" className="text-gray-600 hover:text-gray-900">
              VAT Management
            </Link>
            <Link href="/templates" className="text-gray-600 hover:text-gray-900">
              Templates
            </Link>
            <Link href="/backup" className="text-gray-600 hover:text-gray-900">
              Backup
            </Link>
            <Link href="/rbac" className="text-gray-600 hover:text-gray-900">
              RBAC
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}