import { HighlightWord } from '@/components/ui/HighlightWord'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FEATURES } from '@/constants/landing.constant'
import { FeatureCard } from '@/pages/Landing/components/FeatureCard'
import { getButtonClassName } from '@/utils/button.util'

export const FeaturesSection = () => (
  <section className="bg-oat/55">
    <div className="page-container py-16 md:py-20 xl:py-24">
      <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] xl:gap-16">
        <div className="flex flex-col items-start gap-5">
          <SectionHeading
            eyebrow="What you get"
            title={
              <>
                Everything you need to choose with <HighlightWord tone="butter">confidence</HighlightWord>
              </>
            }
            description="Made for people repainting a room, not for designers."
          />
          <a href="#try" className={getButtonClassName('primary', 'lg', false)}>
            Try it
          </a>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </div>
  </section>
)
