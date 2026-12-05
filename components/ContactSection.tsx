export default function ContactSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Contact Info
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>Gaur City, Noida UP 201301</p>
                <p>
                  <a
                    href="mailto:contact@vahantag.com"
                    className="text-primary-600 hover:underline"
                  >
                    contact@vahantag.com
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+919034664487"
                    className="text-primary-600 hover:underline"
                  >
                    +91 9034 6644 87
                  </a>
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Contact vehicle owner when in need
              </h3>
              <p className="text-gray-600 mb-4">
                VahanTag - Call vehicle owner with Privacy
              </p>
              <p className="text-gray-600">
                Allow people to contact you in case of any issue with your parked vehicle.
                Your contact details will not be shared, but anyone who has any issue with
                your parked vehicle can contact you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

