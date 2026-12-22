import { useLandingPreview } from "@/hooks";
import {
  ColourLibrarySection,
  CtaSection,
  ExamplesSection,
  FeaturesSection,
  HeroSection,
  HowItWorksSection,
} from "./components";

const Landing = () => {
  const { colour, finish, selectColour, selectFinish } = useLandingPreview();

  return (
    <>
      <HeroSection
        colour={colour}
        finish={finish}
        onSelectColour={selectColour}
        onSelectFinish={selectFinish}
      />
      <HowItWorksSection />
      <ColourLibrarySection
        selectedColourId={colour.id}
        onSelectColour={selectColour}
      />
      <FeaturesSection />
      <ExamplesSection />
      <CtaSection />
    </>
  );
};

export default Landing;
