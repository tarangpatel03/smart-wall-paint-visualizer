import { DisclaimerSection } from '@/pages/HowToUse/components/DisclaimerSection'
import { FaqSection } from '@/pages/HowToUse/components/FaqSection'
import { HowToUseCta } from '@/pages/HowToUse/components/HowToUseCta'
import { HowToUseHero } from '@/pages/HowToUse/components/HowToUseHero'
import { StepsSection } from '@/pages/HowToUse/components/StepsSection'
import { TipsSection } from '@/pages/HowToUse/components/TipsSection'

const HowToUse = () => (
  <div className="page-container flex flex-col gap-12 pt-8 pb-16 md:gap-[72px] md:pt-12 md:pb-[72px]">
    <HowToUseHero />
    <StepsSection />
    <TipsSection />
    <FaqSection />
    <DisclaimerSection />
    <HowToUseCta />
  </div>
)

export default HowToUse
