import Link from 'next/link'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to the World of Privacy!
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Allow people to contact you in case of any issue with your parked vehicle.
          </p>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Your contact details will not be shared, but anyone who has any issue with your parked vehicle can contact you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
            >
              Shop Now
            </Link>
            <Link
              href="/learn-more"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-primary-600"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

