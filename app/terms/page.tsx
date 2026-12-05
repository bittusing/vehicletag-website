import PageLayout from '@/components/PageLayout'

export default function TermsPage() {
  return (
    <PageLayout
      title="Terms of Use"
      description="VahanTag Terms and Conditions"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing and using VahanTag services, you accept and agree to be bound by the terms
              and provision of this agreement. If you do not agree to these terms, please do not use
              our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use License</h2>
            <p className="text-gray-600 mb-4">
              Permission is granted to temporarily access the materials on VahanTag's website for
              personal, non-commercial transitory viewing only. This is the grant of a license, not
              a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on VahanTag's website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Privacy Policy</h2>
            <p className="text-gray-600 mb-4">
              Your use of VahanTag services is also governed by our Privacy Policy. Please review
              our Privacy Policy to understand our practices regarding the collection and use of
              your personal information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. User Responsibilities</h2>
            <p className="text-gray-600 mb-4">
              Users are responsible for maintaining the confidentiality of their account information
              and for all activities that occur under their account. Users agree to notify VahanTag
              immediately of any unauthorized use of their account.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Service Availability</h2>
            <p className="text-gray-600 mb-4">
              VahanTag strives to provide reliable service but does not guarantee uninterrupted or
              error-free service. We reserve the right to modify, suspend, or discontinue any part
              of our services at any time without prior notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              In no event shall VahanTag or its suppliers be liable for any damages (including,
              without limitation, damages for loss of data or profit, or due to business interruption)
              arising out of the use or inability to use the materials on VahanTag's website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact Information</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms of Use, please contact us at:
            </p>
            <p className="text-gray-600">
              Email: contact@vahantag.com<br />
              Phone: +91 9034 6644 87<br />
              Address: Gaur City, Noida UP 201301
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

