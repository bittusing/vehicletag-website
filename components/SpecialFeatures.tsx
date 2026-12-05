interface SpecialFeature {
  title: string
  description: string
  icon: string
}

const specialFeatures: SpecialFeature[] = [
  {
    title: 'Vehicle Insurance reminders',
    description: 'Never miss your insurance renewal dates',
    icon: '🛡️',
  },
  {
    title: 'Boom Barrier Integration',
    description: 'Seamless integration with parking barriers',
    icon: '🚧',
  },
  {
    title: 'Location Tracking',
    description: 'Track your vehicle scan locations',
    icon: '📍',
  },
  {
    title: 'Waterproof / Durable Tags',
    description: 'Built to last in all weather conditions',
    icon: '💧',
  },
  {
    title: 'Privacy',
    description: 'Your contact details remain private',
    icon: '🔒',
  },
  {
    title: 'Masked Calls',
    description: 'Receive calls without revealing your number',
    icon: '📞',
  },
]

export default function SpecialFeatures() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Something Special
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Some of our Special Points.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {specialFeatures.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-xs text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

