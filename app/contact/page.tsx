import PageLayout from '@/components/PageLayout'

export default function ContactPage() {
  return (
    <PageLayout
      title="Contact Us"
      description="Get in touch with VahanTag"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-4 text-gray-600">
              <div>
                <p className="font-semibold text-gray-900">Address:</p>
                <p>Gaur City, Noida UP 201301</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Email:</p>
                <a
                  href="mailto:contact@vahantag.com"
                  className="text-primary-600 hover:underline"
                >
                  contact@vahantag.com
                </a>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Phone:</p>
                <a
                  href="tel:+919034664487"
                  className="text-primary-600 hover:underline"
                >
                  +91 9034 6644 87
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Hours</h3>
            <div className="space-y-2 text-gray-600">
              <p><span className="font-semibold text-gray-900">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
              <p><span className="font-semibold text-gray-900">Saturday:</span> 10:00 AM - 4:00 PM</p>
              <p><span className="font-semibold text-gray-900">Sunday:</span> Closed</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Your Name"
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
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Subject"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </PageLayout>
  )
}

