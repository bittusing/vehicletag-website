import PageLayout from '@/components/PageLayout'

export default function AboutPage() {
  return (
    <PageLayout
      title="About Us"
      description="Learn more about VahanTag and our mission"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              VahanTag was born from a simple idea: enable vehicle owners to be contactable
              without compromising their privacy. We understand the frustration of parking
              issues and the need for a solution that respects both parties' privacy.
            </p>
            <p className="text-gray-600 mb-4">
              Our journey began when we realized that leaving phone numbers on windshields
              was not only inconvenient but also a privacy concern. We set out to create a
              better way for people to communicate about parking issues while maintaining
              complete privacy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-4">
              To revolutionize vehicle parking communication by providing privacy-focused
              solutions that connect vehicle owners with those who need to reach them.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-gray-600 mb-4">
              VahanTag provides innovative NFC and QR-enabled tags that allow people to
              contact vehicle owners without revealing personal contact information. Our
              system uses masked calls, SMS, and WhatsApp to ensure complete privacy.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Car and Bike Parking Tags</li>
              <li>NFC Business Cards</li>
              <li>Privacy-focused communication solutions</li>
              <li>Vehicle management systems</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Privacy First</h3>
                <p className="text-gray-600">
                  Your contact information is never shared. We use masked communication
                  channels to protect your privacy.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Customer Centric</h3>
                <p className="text-gray-600">
                  We put our customers first and continuously improve based on their feedback.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
                <p className="text-gray-600">
                  We constantly innovate to provide better solutions for vehicle parking
                  communication.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Reliability</h3>
                <p className="text-gray-600">
                  Our tags are durable, waterproof, and designed to work in all conditions.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

