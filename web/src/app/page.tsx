import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductFeatures from './components/ProductFeatures'
import HowItWorks from './components/HowItWorks'
import SocialProof from './components/SocialProof'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ProductFeatures />
        <HowItWorks />
        <SocialProof />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
