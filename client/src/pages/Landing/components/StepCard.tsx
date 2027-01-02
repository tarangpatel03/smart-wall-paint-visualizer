import { ChipCard } from "@/components/ui";
import type { StepItem } from "@/types";
import { TAG_FAMILY_CLASSES } from "@/utils";

export const StepCard = ({
  number,
  title,
  description,
  family,
  icon: Icon,
}: StepItem) => {
  const classes = TAG_FAMILY_CLASSES[family];

  return (
    <ChipCard family={family} hole>
      <div className="flex flex-col gap-2 py-4 pr-4 pl-7 md:gap-3.5 md:py-7 md:pr-7 md:pl-[38px]">
        <div className="flex items-center gap-3.5">
          <span
            className={`flex size-11 items-center justify-center rounded-2xl md:size-[52px] ${classes.tile} ${classes.edgeWide}`}
          >
            <Icon className="size-[22px] md:size-[26px]" />
          </span>
          <span
            className={`font-display text-[30px] leading-9 md:text-[40px] md:leading-[44px] ${classes.ink}`}
          >
            {number}
          </span>
        </div>
        <h3 className="text-h4">{title}</h3>
        <p className="text-body-sm text-ink-soft">{description}</p>
      </div>
    </ChipCard>
  );
};
