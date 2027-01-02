import { Info } from "lucide-react";
import type { AppSettings } from "@shared";

import { Tag } from "@/components/ui";
import { PHOTO_TIPS } from "@/constants";
import { getFileTypesText, TAG_FAMILY_CLASSES } from "@/utils";

export interface PhotoTipsProps {
  settings: AppSettings;
  isSettingsLoading: boolean;
}

const CARD_CLASSES =
  "flex flex-col gap-4 rounded-[20px] bg-surface p-6 shadow-sm";

export const PhotoTips = ({ settings, isSettingsLoading }: PhotoTipsProps) => (
  <>
    <section className={CARD_CLASSES}>
      <h2 className="text-h5">Photo tips</h2>
      {PHOTO_TIPS.map(({ title, description, family, icon: Icon }) => (
        <div key={title} className="flex items-start gap-3.5">
          <span
            className={`flex size-11 flex-none items-center justify-center rounded-xl ${TAG_FAMILY_CLASSES[family].tile} ${TAG_FAMILY_CLASSES[family].edgeWide}`}
          >
            <Icon className="size-6" />
          </span>
          <div className="flex flex-col gap-0.5">
            <b className="text-body leading-[22px]">{title}</b>
            <span className="text-body-sm text-ink-soft">{description}</span>
          </div>
        </div>
      ))}
    </section>
    <section className={CARD_CLASSES}>
      <h2 className="text-h5">File rules</h2>
      <div className="flex flex-wrap gap-2">
        {[
          getFileTypesText(settings.allowedTypes),
          `Up to ${settings.maxUploadMb} MB`,
          "One photo per project",
        ].map((rule, index) => (
          // The first two rules come from the settings.
          <Tag
            key={rule}
            family="oat"
            className={`h-8 ${isSettingsLoading && index < 2 ? "invisible" : ""}`}
          >
            {rule}
          </Tag>
        ))}
      </div>
    </section>
    <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl bg-info-tint py-3.5 pr-4 pl-[26px] before:absolute before:inset-y-0 before:left-0 before:w-2.5 before:bg-info">
      <Info className="mt-px size-5 flex-none text-info stroke-2" />
      <div className="flex flex-1 flex-col gap-0.5">
        <b className="text-[15px] leading-5">Only upload photos you own</b>
        <span className="text-body-sm text-ink-soft">
          Use photos you took yourself, or ones you have permission to use.
        </span>
      </div>
    </div>
  </>
);
