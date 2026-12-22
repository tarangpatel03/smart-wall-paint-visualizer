import { CircleAlert, TriangleAlert } from "lucide-react";

import { DISCLAIMER_POINTS, PHOTO_OWNERSHIP_NOTE } from "@/constants";
import { TAG_FAMILY_CLASSES } from "@/utils";

export const DisclaimerSection = () => (
  <section
    id="disclaimer"
    aria-labelledby="disclaimer-title"
    className="grid scroll-mt-6 gap-6 rounded-organic bg-surface px-5 py-6 shadow-sm md:p-9 xl:grid-cols-2 xl:gap-9"
  >
    <div className="flex flex-col gap-4">
      <span
        className={`flex size-[52px] items-center justify-center rounded-2xl ${TAG_FAMILY_CLASSES.butter.tile} ${TAG_FAMILY_CLASSES.butter.edgeWide}`}
      >
        <TriangleAlert aria-hidden="true" className="size-[26px] stroke-2" />
      </span>
      <h2 id="disclaimer-title" className="font-display text-h3">
        Disclaimer
      </h2>
      <p className="text-body-lg text-ink-soft">
        Your preview is a helpful guide, not a promise of the final paint
        colour. Always test a sample on your wall before you buy.
      </p>
    </div>
    <div className="flex flex-col gap-5">
      {DISCLAIMER_POINTS.map(({ title, description, family, icon: Icon }) => (
        <div key={title} className="flex items-start gap-3.5">
          <span
            className={`flex size-10 flex-none items-center justify-center rounded-xl ${TAG_FAMILY_CLASSES[family].tile} ${TAG_FAMILY_CLASSES[family].edgeWide}`}
          >
            <Icon aria-hidden="true" className="size-[22px]" />
          </span>
          <div className="flex flex-col gap-0.5">
            <b>{title}</b>
            <span className="text-body text-ink-soft">{description}</span>
          </div>
        </div>
      ))}
      <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl bg-rose/50 py-[18px] pr-5 pl-[26px] before:absolute before:inset-y-0 before:left-0 before:w-2 before:bg-rose-strip">
        <CircleAlert
          aria-hidden="true"
          className="mt-0.5 size-[22px] flex-none stroke-2 text-clay-600"
        />
        <div className="flex flex-col gap-0.5">
          <b>{PHOTO_OWNERSHIP_NOTE.title}</b>
          <span className="text-body">{PHOTO_OWNERSHIP_NOTE.description}</span>
        </div>
      </div>
    </div>
  </section>
);
