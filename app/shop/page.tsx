import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

const products = [
  {
    id: 'car-tag',
    name: 'Car Parking Tag',
    description: 'Contact Vehicle Owner without sharing contact details',
    price: 499,
    image: '🚗',
    href: '/products/car-tag',
  },
  {
    id: 'bike-tag',
    name: '2 Bike Tags',
    description: '2 NGF132 Bike Tags, (1 For Bike, 1 For Helmet). Get Help in emergency and Wrong Parking',
    price: 499,
    image: '🏍️',
    href: '/products/bike-tag',
  },
  {
    id: 'business-card',
    name: 'NFC Business Card',
    description: 'NFC and QR enabled Smart Business Card, Best for freelancers and Influencers',
    price: 599,
    image: '💼',
    href: '/products/business-card',
  },
]

export default function ShopPage() {
  return (
    <PageLayout
      title="Shop"
      description="Browse our range of privacy-focused vehicle tags"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-gray-600 text-center">
            One time purchase. Privacy of phone. Best Seller. COD Available.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="aspect-square bg-gray-50 flex items-center justify-center p-8">
                <div className="text-7xl">{product.image}</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary-600">₹{product.price}</span>
                  <Link
                    href={product.href}
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Shop with VahanTag?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <div className="text-3xl mb-2">🛒</div>
              <p className="font-semibold text-gray-900">COD Available</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🚚</div>
              <p className="font-semibold text-gray-900">Fast Delivery</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🔒</div>
              <p className="font-semibold text-gray-900">Privacy Guaranteed</p>
            </div>
            <div>
              <div className="text-3xl mb-2">⭐</div>
              <p className="font-semibold text-gray-900">Best Seller</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

