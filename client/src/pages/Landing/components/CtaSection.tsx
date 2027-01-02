import { ButtonLink, HighlightWord } from "@/components/ui";
import { ROUTE_PATHS } from "@/constants";
import { PaintFan } from "./PaintFan";

export const CtaSection = () => (
  <section className="page-container pt-6 pb-10 reveal xl:pb-16">
    <div className="relative flex flex-col items-start justify-between gap-12 overflow-hidden rounded-organic bg-brand-50 px-6 py-10 shadow-[inset_0_0_0_1.5px_var(--color-brand-100)] md:p-12 lg:flex-row lg:items-center xl:px-20 xl:py-[72px]">
      <div className="relative z-[1] flex max-w-[560px] flex-col gap-5">
        <h2 className="font-display text-h3 md:text-h2">
          Ready to find your <HighlightWord tone="brand">colour</HighlightWord>?
        </h2>
        <p className="text-body-lg text-ink-soft">
          Upload a photo of your room and try your first colour in a few
          minutes.
        </p>
        <div className="mt-2 flex flex-wrap gap-3 max-md:flex-col">
          <ButtonLink
            to={ROUTE_PATHS.register}
            variant="outline"
            size="lg"
            className="max-md:w-full"
          >
            Sign up
          </ButtonLink>
        </div>
      </div>
      <PaintFan />
    </div>
  </section>
);
