import PageLayout from '@/components/PageLayout'

export default function PrivacyPage() {
  return (
    <PageLayout
      title="Privacy Policy"
      description="VEHICLETAG Privacy Policy"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
            <p className="text-gray-600 mb-4">
              At VEHICLETAG, we are committed to protecting your privacy. We collect the following types
              of information:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Personal identification information (name, email, phone number)</li>
              <li>Vehicle registration details</li>
              <li>Usage data and analytics</li>
              <li>Device information when you use our services</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-600 mb-4">
              We use the collected information for various purposes:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>To provide and maintain our services</li>
              <li>To let people who scan your tag message or call you</li>
              <li>To notify you about changes to our services</li>
              <li>To provide customer support</li>
              <li>To detect, prevent and address technical issues</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Privacy Protection</h2>
            <p className="text-gray-600 mb-4">
              Our core feature is privacy protection. When someone contacts you through VEHICLETAG:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Your phone number is never printed on the sticker or displayed on the page</li>
              <li>The person scanning sees only a masked vehicle number</li>
              <li>Messages are delivered through our platform and you are alerted by SMS</li>
              <li>Requests are rate-limited and abusive use can be blocked</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate security measures to protect your personal information against
              unauthorized access, alteration, disclosure, or destruction. However, no method of
              transmission over the Internet is 100% secure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Retention</h2>
            <p className="text-gray-600 mb-4">
              We retain your personal information only for as long as necessary to fulfill the purposes
              outlined in this privacy policy, unless a longer retention period is required by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
            <p className="text-gray-600 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of certain communications</li>
              <li>Ask us to deactivate your tag at any time</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies</h2>
            <p className="text-gray-600 mb-4">
              We use cookies to enhance your experience on our website. You can choose to disable
              cookies through your browser settings, though this may affect some functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <p className="text-gray-600">
              Email: contact@vehicletag.in<br />
              Phone: +91 9034 6644 87<br />
              Address: Gaur City, Noida UP 201301
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

