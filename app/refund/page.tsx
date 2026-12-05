import PageLayout from '@/components/PageLayout'

export default function RefundPage() {
  return (
    <PageLayout
      title="Refund Policy"
      description="VahanTag Refund and Return Policy"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Return Eligibility</h2>
            <p className="text-gray-600 mb-4">
              Products can be returned within 7 days of delivery if they are:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Unopened and in original packaging</li>
              <li>Defective or damaged upon arrival</li>
              <li>Wrong product received</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Refund Process</h2>
            <p className="text-gray-600 mb-4">
              To initiate a refund:
            </p>
            <ol className="list-decimal list-inside text-gray-600 space-y-2 ml-4">
              <li>Contact our customer support team within 7 days of delivery</li>
              <li>Provide your order number and reason for return</li>
              <li>Return the product in original condition with all accessories</li>
              <li>Refund will be processed within 5-7 business days after receiving the product</li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Refund Methods</h2>
            <p className="text-gray-600 mb-4">
              Refunds will be processed through the original payment method. For COD (Cash on
              Delivery) orders, refunds will be processed via bank transfer or digital wallet.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Non-Refundable Items</h2>
            <p className="text-gray-600 mb-4">
              The following are not eligible for refund:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Digital products (eTags) once downloaded</li>
              <li>Products damaged by customer misuse</li>
              <li>Products returned after 7 days</li>
              <li>Products without original packaging</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Shipping Costs</h2>
            <p className="text-gray-600 mb-4">
              If the return is due to our error (wrong product, defective item), we will cover
              the return shipping costs. Otherwise, return shipping costs are the customer's
              responsibility.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Contact</h2>
            <p className="text-gray-600 mb-4">
              For refund inquiries, please contact:
            </p>
            <p className="text-gray-600">
              Email: support@vahantag.com<br />
              Phone: +91 9034 6644 87<br />
              Address: Gaur City, Noida UP 201301
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

