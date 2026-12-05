import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import ScanPreview from '@/components/ScanPreview'
import Pricing from '@/components/Pricing'
import Programs from '@/components/Programs'
import FAQ from '@/components/FAQ'
import FinalCTA from '@/components/FinalCTA'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HowItWorks />
      <ScanPreview />
      <Pricing />
      <Programs />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
