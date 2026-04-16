import Navbar from '@/components/soff/Navbar'
import HeroSection from '@/components/soff/Hero'
import Stats from '@/components/soff/Stats'
import HowItWorks from '@/components/soff/HowItWorks'
import CreatorTypes from '@/components/soff/CreatorTypes'
import EarlyAccess from '@/components/soff/EarlyAccess'
import Community from '@/components/soff/Community'
import FAQ from '@/components/soff/FAQ'
import FinalCTA from '@/components/soff/FinalCTA'

export default function Home() {
  return (
    <main className="bg-[#0B0B0F] text-white">
      <Navbar />
      <HeroSection />
      <Stats />
      <HowItWorks />
      <CreatorTypes />
      <EarlyAccess />
      <Community />
      <FAQ />
      <FinalCTA />
    </main>
  )
}
