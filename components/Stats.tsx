interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '950,000+', label: 'Active tags' },
  { value: '4x', label: 'Revenue Growth' },
  { value: '98.7%', label: 'Customer Satisfaction' },
]

export default function Stats() {
  return (
    <section className="py-16 bg-primary-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-5xl md:text-6xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-xl text-primary-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

