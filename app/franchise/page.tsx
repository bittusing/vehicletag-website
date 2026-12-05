import PageLayout from '@/components/PageLayout'
import Link from 'next/link'

export default function FranchisePage() {
  return (
    <PageLayout
      title="Franchise Management"
      description="Join VahanTag as a Franchise Partner"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Let's Get Franchise and Work Together
          </h2>
          <p className="text-xl text-gray-600">
            Start your reselling or franchise with VahanTag
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">₹2L Min Investment</h3>
            <p className="text-gray-600">Start your reselling or franchise with 2L investment</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Exclusive Rights</h3>
            <p className="text-gray-600">City wise exclusive rights for franchise partners</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">📢</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Free Marketing</h3>
            <p className="text-gray-600">We will cover your 50% marketing cost</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Order Fulfillment</h3>
            <p className="text-gray-600">We can fulfill your orders on COD</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">👨‍💼</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Dedicated Manager</h3>
            <p className="text-gray-600">Dedicated support to assist and grow</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Sell Assist</h3>
            <p className="text-gray-600">We will train your staff to sell and grow</p>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Join VahanTag?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">✅ Proven Business Model</h4>
              <p className="text-gray-600 text-sm">950,000+ active users and growing</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">✅ High Demand Product</h4>
              <p className="text-gray-600 text-sm">Best seller on Amazon and Flipkart</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">✅ Marketing Support</h4>
              <p className="text-gray-600 text-sm">50% marketing cost coverage</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">✅ Training Provided</h4>
              <p className="text-gray-600 text-sm">Complete training for your team</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Apply for Franchise</h3>
          <form className="space-y-6 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Tell us about your interest in VahanTag franchise..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              Submit Application
            </button>
          </form>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Or contact our franchise manager directly:</p>
          <p className="text-lg text-gray-900 font-semibold">
            Email: franchise@vahantag.com<br />
            Phone: +91 9034 6644 87
          </p>
        </div>
      </div>
    </PageLayout>
  )
}

