import { HighlightWord, SectionHeading } from "@/components/ui";
import { FEATURES } from "@/constants";
import { FeatureCard } from "./FeatureCard";

export const FeaturesSection = () => (
  <section className="bg-oat/55">
    <div className="page-container py-10 reveal md:py-14 xl:py-16">
      <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] xl:gap-16">
        <div className="flex flex-col items-start gap-5">
          <SectionHeading
            eyebrow="What you get"
            title={
              <>
                Everything you need to choose with{" "}
                <HighlightWord tone="butter">confidence</HighlightWord>
              </>
            }
            description="Made for people repainting a room, not for designers."
          />
        </div>
        <div className="grid gap-3 md:grid-cols-2 md:gap-5">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </div>
  </section>
);
