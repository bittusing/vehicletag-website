import PageLayout from '@/components/PageLayout'

export default function DemoPage() {
  return (
    <PageLayout
      title="Check All Demo"
      description="See how VahanTag works"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">How to Scan a Tag</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">1</span>
                <p className="text-gray-600 pt-1">Open your phone's camera or QR code scanner</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">2</span>
                <p className="text-gray-600 pt-1">Point at the VahanTag QR code on the vehicle</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">3</span>
                <p className="text-gray-600 pt-1">Tap the notification or scan the code</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">4</span>
                <p className="text-gray-600 pt-1">Contact the owner via masked call, SMS, or WhatsApp</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">NFC Tap Feature</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">1</span>
                <p className="text-gray-600 pt-1">Enable NFC on your smartphone</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">2</span>
                <p className="text-gray-600 pt-1">Simply tap your phone on the VahanTag</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">3</span>
                <p className="text-gray-600 pt-1">Instantly connect without scanning</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">4</span>
                <p className="text-gray-600 pt-1">Works even without internet connection</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Try It Yourself</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">📱</div>
              <h4 className="font-semibold text-gray-900 mb-2">Demo QR Code</h4>
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-4xl">📱</div>
              </div>
              <p className="text-sm text-gray-600">Scan this QR code to see how it works</p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h4 className="font-semibold text-gray-900 mb-2">Live Demo</h4>
              <p className="text-sm text-gray-600 mb-4">See a live demonstration of our tag system</p>
              <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                Start Demo
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">📹</div>
              <h4 className="font-semibold text-gray-900 mb-2">Video Tutorial</h4>
              <p className="text-sm text-gray-600 mb-4">Watch our comprehensive video guide</p>
              <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                Watch Video
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

