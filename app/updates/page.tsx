import PageLayout from '@/components/PageLayout'

const updates = [
  {
    date: '2024-01-15',
    title: 'New NFC Business Card Feature',
    description: 'We\'ve launched our new NFC-enabled business cards perfect for professionals and influencers.',
  },
  {
    date: '2024-01-10',
    title: 'Instant PDF Delivery',
    description: 'Now get instant eTag delivery on WhatsApp and Email as PDF. Works offline as well!',
  },
  {
    date: '2024-01-05',
    title: 'Vehicle IN/OUT Logs',
    description: 'New feature allows societies and corporates to manage vehicle entry logs using VahanTag.',
  },
  {
    date: '2023-12-28',
    title: '950,000 Active Users Milestone',
    description: 'We\'ve reached a major milestone with over 950,000 active tags across India.',
  },
]

export default function UpdatesPage() {
  return (
    <PageLayout
      title="Updates"
      description="Latest news and updates from VahanTag"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {updates.map((update, index) => (
            <article
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{update.title}</h2>
                <time className="text-sm text-gray-500 whitespace-nowrap ml-4">
                  {new Date(update.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
              <p className="text-gray-600">{update.description}</p>
            </article>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

