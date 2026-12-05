import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export default function BusinessCardPage() {
  return (
    <PageLayout
      title="NFC Business Card"
      description="Smart Business Card by VahanTag - Best for freelancers and Influencers"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="aspect-square bg-white rounded-lg flex items-center justify-center mb-6">
              <div className="text-6xl">💼</div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-600 mb-4">₹599</p>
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
                  <h3 className="font-semibold text-gray-900 mb-1">NFC and QR Enabled</h3>
                  <p className="text-gray-600">Tap or scan to instantly share your contact information and portfolio.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Custom Logo and Branding</h3>
                  <p className="text-gray-600">Add your logo and company name for professional branding.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Special CRM Access</h3>
                  <p className="text-gray-600">Get dedicated CRM access to manage your tags and track interactions.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Staff Management</h3>
                  <p className="text-gray-600">Add your staff to manage vehicle logs and business interactions.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Increase Customer Loyalty</h3>
                  <p className="text-gray-600">Build stronger relationships with clients through easy contact.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Dedicated Support Manager</h3>
                  <p className="text-gray-600">Get personal assistance to help you make the most of your business card.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Perfect For</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">👨‍💼 Freelancers</h4>
              <p className="text-gray-600 text-sm">Share your portfolio and contact info instantly</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">📱 Influencers</h4>
              <p className="text-gray-600 text-sm">Connect with brands and followers easily</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🏢 Small Business</h4>
              <p className="text-gray-600 text-sm">Professional networking and client management</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🚗 Fleet Owners</h4>
              <p className="text-gray-600 text-sm">Manage vehicle logs and client check-ins</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">💼 Real Estate</h4>
              <p className="text-gray-600 text-sm">Quick property sharing and contact exchange</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">🎯 Sales Professionals</h4>
              <p className="text-gray-600 text-sm">Never miss a lead with instant contact sharing</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h3>
          <div className="space-y-4 text-gray-600">
            <p>1. Customize your business card with your logo, contact information, and portfolio links</p>
            <p>2. Share your NFC/QR code business card with clients or tap it on their phones</p>
            <p>3. Clients instantly receive your contact information and can save it with one click</p>
            <p>4. Track interactions and manage your network through the dedicated CRM</p>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

