import { ADMIN_COLOUR_HEX_PRESETS, FINISHES } from "@/constants";
import { FinishButton } from "@/components/ui";
import { SettingsCard } from "./SettingsCard";
import type { FinishName } from "@/types";

export interface DefaultsSectionProps {
  defaultFinish: FinishName;
  onChange: (finish: FinishName) => void;
}

export const DefaultsSection = ({
  defaultFinish,
  onChange,
}: DefaultsSectionProps) => (
  <SettingsCard title="Defaults" description="What a new design starts with.">
    <div
      role="group"
      aria-labelledby="default-finish-label"
      className="flex flex-col gap-2"
    >
      <span id="default-finish-label" className="text-body-sm font-semibold">
        Default finish
      </span>
      <div className="flex max-w-[420px] gap-2.5">
        {FINISHES.map((finish) => (
          <FinishButton
            key={finish.name}
            finish={finish}
            hex={ADMIN_COLOUR_HEX_PRESETS[0]}
            isSelected={finish.name === defaultFinish}
            onSelect={() => onChange(finish.name)}
          />
        ))}
      </div>
    </div>
  </SettingsCard>
);
