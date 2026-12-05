import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Products from '@/components/Products'
import Stats from '@/components/Stats'
import Testimonials from '@/components/Testimonials'
import ContactSection from '@/components/ContactSection'
import SpecialFeatures from '@/components/SpecialFeatures'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Products />
      <SpecialFeatures />
      <Stats />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  )
}

