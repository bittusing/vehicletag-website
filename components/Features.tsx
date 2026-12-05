interface Feature {
  title: string
  description: string
  icon: string
}

const features: Feature[] = [
  {
    title: 'Private Contact',
    description: 'Your contact details are not shared when someone contacts you.',
    icon: '🔒',
  },
  {
    title: 'Masked Calls',
    description: 'Your phone number is kept private, you will get Masked Calls, SMS and WhatsApp.',
    icon: '📞',
  },
  {
    title: 'Instant PDF Delivery',
    description: 'Need instant delivery, get instant delivery on your WhatsApp and Email as a PDF. Works offline as well.',
    icon: '📄',
  },
]

export default function Features() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Car & Bike Sampark tag
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Privacy and Security at its Best, VahanTag Vehicle Parking Tag.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

