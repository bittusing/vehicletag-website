interface Testimonial {
  text: string
  author: string
  source: string
}

const testimonials: Testimonial[] = [
  {
    text: 'Good idea and execution..need to add option for calling also using virtual number system.',
    author: 'Google Review',
    source: 'Google',
  },
  {
    text: 'A must have for all vehicles. More and more people should start using this.',
    author: 'Amazon Customer',
    source: 'Amazon',
  },
  {
    text: "I love it. It's a wonderful product now u don't have to leave you number when your vehicle is parked.",
    author: 'Amazon Customer',
    source: 'Amazon',
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-6 border-l-4 border-primary-600"
            >
              <p className="text-gray-700 mb-4 italic">&quot;{testimonial.text}&quot;</p>
              <p className="text-sm font-semibold text-gray-900">{testimonial.author}</p>
              <p className="text-xs text-gray-500">{testimonial.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

