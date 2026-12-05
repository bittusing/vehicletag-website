import PageLayout from '@/components/PageLayout'

export default function ShippingPage() {
  return (
    <PageLayout
      title="Shipping Policy"
      description="VEHICLETAG Shipping and Delivery Information"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Shipping Locations</h2>
            <p className="text-gray-600 mb-4">
              We currently ship to all locations across India. International shipping is not
              available at this time.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Delivery Time</h2>
            <p className="text-gray-600 mb-4">
              Standard delivery times:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li><strong>Metro Cities:</strong> 3-5 business days</li>
              <li><strong>Tier 1 Cities:</strong> 5-7 business days</li>
              <li><strong>Other Cities:</strong> 7-10 business days</li>
              <li><strong>Rural Areas:</strong> 10-14 business days</li>
            </ul>
            <p className="text-gray-600 mt-4">
              Delivery times may vary during festivals, holidays, or unforeseen circumstances.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Shipping Partners</h2>
            <p className="text-gray-600 mb-4">
              We ship through trusted courier partners. Courier name and tracking details are added to your order once it is dispatched.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Shipping Charges</h2>
            <p className="text-gray-600 mb-4">
              Shipping charges:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li><strong>Online orders:</strong> delivery is included in the price shown at checkout</li>
            </ul>
          </section>

          <section className="mb-8">
            
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Order Tracking</h2>
            <p className="text-gray-600 mb-4">
              Once your order is shipped, you can follow your order on the Track Order page using your order number and mobile number.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Instant Delivery</h2>
            <p className="text-gray-600 mb-4">
              For instant delivery, you can download the eTag PDF version immediately after
              purchase. It can be printed and used right away.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact</h2>
            <p className="text-gray-600 mb-4">
              For shipping inquiries, please contact:
            </p>
            <p className="text-gray-600">
              Email: Info@digivist.in<br />
              Phone: +91 9034 6644 87<br />
              Address: Registered address: to be added
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

