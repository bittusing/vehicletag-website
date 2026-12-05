import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export default function BikeTagPage() {
  return (
    <PageLayout
      title="Bike Parking Tag"
      description="Get Help in emergency and Wrong Parking - 2 Tags (1 For Bike, 1 For Helmet)"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="aspect-square bg-white rounded-lg flex items-center justify-center mb-6">
              <div className="text-6xl">🏍️</div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-600 mb-4">₹499</p>
              <p className="text-gray-600 mb-4">2 Tags (1 For Bike, 1 For Helmet)</p>
              <Link
                href="/shop"
                className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
              >
                Add to Cart
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Features</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Masked Calls + WhatsApp</h3>
                  <p className="text-gray-600">Your phone number is kept private. Receive masked calls and WhatsApp messages.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Emergency Call</h3>
                  <p className="text-gray-600">Add your emergency contact details for urgent situations.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">One Time Buy</h3>
                  <p className="text-gray-600">Buy once and access all free services always. No recurring fees.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Vehicle IN and Out Logs</h3>
                  <p className="text-gray-600">Perfect for office or society parking management.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Dual Tags</h3>
                  <p className="text-gray-600">Get 2 tags - one for your bike and one for your helmet for complete protection.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Compact Design</h3>
                  <p className="text-gray-600">Small, lightweight tags perfect for bikes and helmets.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Perfect For</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🚴 Delivery Riders</h4>
              <p className="text-gray-600 text-sm">Avoid delays and communicate easily with customers</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🏢 Office Parking</h4>
              <p className="text-gray-600 text-sm">Let colleagues contact you about parking issues</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🏘️ Society Parking</h4>
              <p className="text-gray-600 text-sm">Help neighbors reach you when needed</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🚨 Emergency Situations</h4>
              <p className="text-gray-600 text-sm">Quick contact in case of accidents or emergencies</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

