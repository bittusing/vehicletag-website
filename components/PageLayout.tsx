import Header from './Header'
import Footer from './Footer'

interface PageLayoutProps {
  children: React.ReactNode
  title?: string
  description?: string
}

export default function PageLayout({ children, title, description }: PageLayoutProps) {
  return (
    <main className="min-h-screen">
      <Header />
      {(title || description) && (
        <div className="bg-primary-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {title && (
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
            )}
            {description && (
              <p className="text-xl text-primary-100">{description}</p>
            )}
          </div>
        </div>
      )}
      <div className="py-12">
        {children}
      </div>
      <Footer />
    </main>
  )
}

