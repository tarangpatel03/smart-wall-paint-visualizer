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
      <div className="flex flex-col gap-3.5 py-7 pr-7 pl-[38px]">
        <div className="flex items-center gap-3.5">
          <span
            className={`flex size-[52px] items-center justify-center rounded-2xl ${classes.tile} ${classes.edgeWide}`}
          >
            <Icon className="size-[26px]" />
          </span>
          <span
            className={`font-display text-[40px] leading-[44px] ${classes.ink}`}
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
