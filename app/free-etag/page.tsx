import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export default function FreeETagPage() {
  return (
    <PageLayout
      title="Get Free eTag"
      description="Get instant PDF delivery of your VahanTag eTag"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Free PDF eTag</h2>
          <p className="text-gray-600 mb-6">
            Get instant eTag delivery on your WhatsApp and Email as a PDF. Works offline as well.
            This is a free replacement for your physical tag.
          </p>
          <div className="bg-primary-50 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Features:</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Instant delivery via WhatsApp and Email</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Works offline - no internet required</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Free replacement for physical tag</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">✓</span>
                <span>Print and use immediately</span>
              </li>
            </ul>
          </div>
          <Link
            href="/login"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            Login to Download
          </Link>
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">How to Get Your Free eTag</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">1</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Login or Register</h4>
                <p className="text-gray-600">Create an account or login to your existing VahanTag account</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">2</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Verify Your Vehicle</h4>
                <p className="text-gray-600">Add your vehicle details and verify your ownership</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">3</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Download eTag</h4>
                <p className="text-gray-600">Download your free PDF eTag instantly</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">4</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Print and Use</h4>
                <p className="text-gray-600">Print the eTag and stick it on your vehicle</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

