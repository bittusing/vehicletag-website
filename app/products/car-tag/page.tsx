import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export default function CarTagPage() {
  return (
    <PageLayout
      title="Car Parking Tag"
      description="Privacy and Security at its Best - Contact vehicle owner without sharing contact details"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="aspect-square bg-white rounded-lg flex items-center justify-center mb-6">
              <div className="text-6xl">🚗</div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-600 mb-4">₹499</p>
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
                  <h3 className="font-semibold text-gray-900 mb-1">Masked Calls, SMS, WhatsApp</h3>
                  <p className="text-gray-600">Your phone number is kept private. You will receive masked calls, SMS, and WhatsApp messages.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Upload Files</h3>
                  <p className="text-gray-600">Add your vehicle documents and access them with OTP for security.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Vehicle IN and Out Logs</h3>
                  <p className="text-gray-600">Societies and corporate can manage vehicle entry logs using the same Tag.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Emergency Call</h3>
                  <p className="text-gray-600">Add your emergency contact details in the tag for urgent situations.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">One Time Buy</h3>
                  <p className="text-gray-600">Buy the tag once, and access all free services always. No recurring fees.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Waterproof & Durable</h3>
                  <p className="text-gray-600">Built to last in all weather conditions. Waterproof and durable design.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h4 className="font-semibold text-gray-900 mb-2">Scan the Tag</h4>
              <p className="text-gray-600 text-sm">Anyone can scan the QR/NFC code on your car</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h4 className="font-semibold text-gray-900 mb-2">Contact You</h4>
              <p className="text-gray-600 text-sm">They can call or message you via masked number</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h4 className="font-semibold text-gray-900 mb-2">Privacy Protected</h4>
              <p className="text-gray-600 text-sm">Your real number is never revealed</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose VahanTag Car Tag?</h3>
          <ul className="space-y-3 text-gray-600">
            <li>• Best Seller on Amazon and Flipkart</li>
            <li>• COD (Cash on Delivery) Available</li>
            <li>• Instant PDF delivery option</li>
            <li>• Works offline with QR code</li>
            <li>• Fast Tag recharge reminders</li>
            <li>• Insurance and PUC reminders</li>
            <li>• 950,000+ active users trust us</li>
          </ul>
        </div>
      </div>
    </PageLayout>
  )
}

