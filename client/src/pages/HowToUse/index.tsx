import {
  DisclaimerSection,
  FaqSection,
  HowToUseCta,
  HowToUseHero,
  StepsSection,
  TipsSection,
} from "./components";

const HowToUse = () => (
  <div className="page-container flex flex-col gap-12 pt-8 pb-16 md:gap-[72px] md:pt-12 md:pb-[72px]">
    <HowToUseHero />
    <StepsSection />
    <TipsSection />
    <FaqSection />
    <DisclaimerSection />
    <HowToUseCta />
  </div>
);

export default HowToUse;
