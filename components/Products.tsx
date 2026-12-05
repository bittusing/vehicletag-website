import Link from 'next/link'

interface Product {
  id: string
  name: string
  description: string
  price: number
  features: string[]
  image?: string
}

const products: Product[] = [
  {
    id: 'car-tag',
    name: 'Car Parking Tag',
    description: 'Masked Calls, SMS, WhatsApp and Emergency Help.',
    price: 499,
    features: [
      'Upload Files - Add your vehicle documents, access with OTP',
      'Vehicle IN and Out Logs - Societies and corporate can manage vehicle entry logs',
      'One time Buy - Buy the tag once, and access all free services always',
    ],
  },
  {
    id: 'bike-tag',
    name: 'Bike Parking Tag',
    description: 'Get Help in emergency and Wrong Parking. 2 Tags (1 For Bike, 1 For Helmet)',
    price: 499,
    features: [
      'Masked Calls + WhatsApp',
      'Emergency Call',
      'One time Buy',
      'Vehicle IN and Out Logs',
    ],
  },
  {
    id: 'business-card',
    name: 'NFC Business Card',
    description: 'Smart Business Card by VahanTag. Best for freelancers and Influencers',
    price: 599,
    features: [
      'NFC and QR enabled',
      'Add your logo and name',
      'Get special CRM access',
      'Increase customer loyalty',
    ],
  },
]

export default function Products() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            One time purchase. Privacy of phone. Best Seller. COD Available.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-600">
                      <span className="text-primary-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary-600">
                    ₹{product.price}
                  </span>
                  <Link
                    href={`/products/${product.id}`}
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Add to Cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

