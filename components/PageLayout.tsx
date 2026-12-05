import Header from './Header'
import Footer from './Footer'
import FloatingWhatsApp from './FloatingWhatsApp'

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
        <div className="bg-primary-900 py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {title && <h1 className="text-4xl font-extrabold md:text-5xl">{title}</h1>}
            {description && <p className="mt-3 max-w-2xl text-lg text-primary-100">{description}</p>}
          </div>
          <div className="hazard mt-10 h-2" />
        </div>
      )}
      <div className="py-12">{children}</div>
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
