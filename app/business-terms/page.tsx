import PageLayout from '@/components/PageLayout'

export default function BusinessTermsPage() {
  return (
    <PageLayout
      title="Business Terms"
      description="VahanTag Business Terms and Conditions"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Business Account Terms</h2>
            <p className="text-gray-600 mb-4">
              Business accounts are subject to additional terms and conditions. By creating a business
              account, you agree to comply with all applicable business terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Service Usage</h2>
            <p className="text-gray-600 mb-4">
              Business accounts may use VahanTag services for:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Fleet management</li>
              <li>Corporate parking management</li>
              <li>Vehicle tracking and logs</li>
              <li>Staff management features</li>
              <li>Custom branding and CRM access</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Billing and Payments</h2>
            <p className="text-gray-600 mb-4">
              Business accounts may be subject to different pricing structures. All payments are
              due according to the agreed-upon schedule. Late payments may result in service
              suspension.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Ownership</h2>
            <p className="text-gray-600 mb-4">
              Business customers retain ownership of their data. VahanTag will not use business
              customer data for any purpose other than providing the agreed-upon services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Service Level Agreement</h2>
            <p className="text-gray-600 mb-4">
              Business accounts may have specific service level agreements. Please contact our
              business support team for details regarding uptime guarantees and support response
              times.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Contact</h2>
            <p className="text-gray-600 mb-4">
              For business inquiries, please contact:
            </p>
            <p className="text-gray-600">
              Email: business@vahantag.com<br />
              Phone: +91 9034 6644 87<br />
              Address: Gaur City, Noida UP 201301
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

