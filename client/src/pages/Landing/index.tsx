import { useLandingPreview } from '@/hooks/useLandingPreview'
import { ColourLibrarySection } from '@/pages/Landing/components/ColourLibrarySection'
import { CtaSection } from '@/pages/Landing/components/CtaSection'
import { ExamplesSection } from '@/pages/Landing/components/ExamplesSection'
import { FeaturesSection } from '@/pages/Landing/components/FeaturesSection'
import { HeroSection } from '@/pages/Landing/components/HeroSection'
import { HowItWorksSection } from '@/pages/Landing/components/HowItWorksSection'

const Landing = () => {
  const { colour, finish, selectColour, selectFinish } = useLandingPreview()

  return (
    <>
      <HeroSection colour={colour} finish={finish} onSelectColour={selectColour} onSelectFinish={selectFinish} />
      <HowItWorksSection />
      <ColourLibrarySection selectedColourId={colour.id} onSelectColour={selectColour} />
      <FeaturesSection />
      <ExamplesSection />
      <CtaSection />
    </>
  )
}

export default Landing
