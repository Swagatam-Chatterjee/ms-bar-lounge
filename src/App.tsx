import { useLenis } from '@/hooks/useLenis'
import Navigation from '@/components/Navigation'
import HeroSection from '@/sections/HeroSection'
import IntroductionSection from '@/sections/IntroductionSection'
import ShiftLineSection from '@/sections/ShiftLineSection'
import ExperienceSection from '@/sections/ExperienceSection'
import CocktailCarouselSection from '@/sections/CocktailCarouselSection'
import AmbianceGallerySection from '@/sections/AmbianceGallerySection'
import AtmosphereTagsSection from '@/sections/AtmosphereTagsSection'
import TestimonialsSection from '@/sections/TestimonialsSection'
import VisitUsSection from '@/sections/VisitUsSection'
import FooterSection from '@/sections/FooterSection'
import PremiumMenuSection from '@/sections/PremiumMenuSection'
function App() {
  useLenis()

  return (
    <div className="relative">
      <Navigation />
      <HeroSection />
      <IntroductionSection />
      <ShiftLineSection />
      <ExperienceSection />
      <CocktailCarouselSection />
      <PremiumMenuSection />
      <AmbianceGallerySection />
      <AtmosphereTagsSection />
      <TestimonialsSection />
      <VisitUsSection />
      <FooterSection />
    </div>
  )
}

export default App
