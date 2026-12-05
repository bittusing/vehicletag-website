import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export default function LearnMorePage() {
  return (
    <PageLayout
      title="Learn More"
      description="Everything you need to know about VahanTag"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What is VahanTag?</h2>
          <p className="text-lg text-gray-600 mb-4">
            VahanTag is a revolutionary privacy-focused vehicle parking tag that allows people to
            contact vehicle owners without revealing personal contact information. Using NFC and
            QR code technology, VahanTag enables secure, masked communication between vehicle
            owners and those who need to reach them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h3>
            <ol className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="font-semibold text-primary-600 mr-2">1.</span>
                <span>Attach your VahanTag to your vehicle</span>
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-primary-600 mr-2">2.</span>
                <span>Anyone can scan the QR code or tap NFC to contact you</span>
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-primary-600 mr-2">3.</span>
                <span>They can call, message, or WhatsApp you via masked numbers</span>
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-primary-600 mr-2">4.</span>
                <span>Your real phone number stays completely private</span>
              </li>
            </ol>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Benefits</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Complete privacy protection</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>One-time purchase, lifetime service</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Works offline with QR codes</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Waterproof and durable design</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Emergency contact feature</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Use Cases</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <div className="text-4xl mb-3">🚗</div>
              <h4 className="font-semibold text-gray-900 mb-2">Parking Issues</h4>
              <p className="text-gray-600 text-sm">Let others contact you if your car is blocking their way</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="text-4xl mb-3">🚨</div>
              <h4 className="font-semibold text-gray-900 mb-2">Emergencies</h4>
              <p className="text-gray-600 text-sm">Enable quick contact in case of accidents or urgent situations</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="text-4xl mb-3">🏢</div>
              <h4 className="font-semibold text-gray-900 mb-2">Office/Society</h4>
              <p className="text-gray-600 text-sm">Manage vehicle entry logs and parking in corporate spaces</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Product Options</h3>
          <div className="space-y-6">
            <div className="border-l-4 border-primary-600 pl-6">
              <h4 className="font-semibold text-gray-900 mb-2">Car Parking Tag - ₹499</h4>
              <p className="text-gray-600 mb-2">
                Perfect for car owners. Includes all features like masked calls, SMS, WhatsApp,
                emergency contacts, and vehicle logs.
              </p>
              <Link href="/products/car-tag" className="text-primary-600 hover:underline font-semibold">
                Learn more →
              </Link>
            </div>
            <div className="border-l-4 border-primary-600 pl-6">
              <h4 className="font-semibold text-gray-900 mb-2">Bike Parking Tag - ₹499</h4>
              <p className="text-gray-600 mb-2">
                Get 2 tags (one for bike, one for helmet). Ideal for two-wheeler owners and
                delivery riders.
              </p>
              <Link href="/products/bike-tag" className="text-primary-600 hover:underline font-semibold">
                Learn more →
              </Link>
            </div>
            <div className="border-l-4 border-primary-600 pl-6">
              <h4 className="font-semibold text-gray-900 mb-2">NFC Business Card - ₹599</h4>
              <p className="text-gray-600 mb-2">
                Professional networking solution for freelancers, influencers, and small businesses.
                Includes CRM access.
              </p>
              <Link href="/products/business-card" className="text-primary-600 hover:underline font-semibold">
                Learn more →
              </Link>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
          <p className="text-gray-600 mb-6">
            Join over 950,000 users who trust VahanTag for privacy-focused vehicle communication
          </p>
          <Link
            href="/shop"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </PageLayout>
  )
}

