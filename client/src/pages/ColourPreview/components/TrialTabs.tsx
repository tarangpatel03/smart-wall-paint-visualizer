import { Plus } from "lucide-react";
import type { Colour, Wall, PaintTrial } from "@shared";

import { MAX_TRIALS } from "@/constants";
import { getTrialDots } from "@/utils";

export interface TrialTabsProps {
  trials: PaintTrial[];
  colours: Colour[];
  activeId: string;
  walls: Wall[];
  onSelect: (id: string) => void;
  onAdd: () => void;
}

export const TrialTabs = ({
  trials,
  colours,
  activeId,
  walls,
  onSelect,
  onAdd,
}: TrialTabsProps) => (
  <div className="flex items-center gap-2 overflow-x-auto pb-1">
    <div
      role="tablist"
      aria-label="Design trials"
      className="flex items-center gap-2"
    >
      {trials.map((trial) => {
        const isActive = trial.id === activeId;
        return (
          <button
            key={trial.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(trial.id)}
            className={`flex h-11 flex-none cursor-pointer items-center gap-2 rounded-xl px-4 text-[15px] font-bold press focus-visible:shadow-ring focus-visible:outline-none ${
              isActive
                ? "bg-brand-600 text-white shadow-[inset_0_-3px_0_var(--color-brand-800)] not-disabled:active:bg-brand-800 not-disabled:active:shadow-none"
                : "bg-surface text-ink shadow-[inset_0_0_0_1.5px_var(--color-field),inset_0_-3px_0_var(--color-line)] hover:bg-linen not-disabled:active:bg-line not-disabled:active:shadow-[inset_0_0_0_1.5px_var(--color-field)]"
            }`}
          >
            <span className="flex -space-x-1">
              {getTrialDots(colours, trial, walls).map((hex) => (
                <span
                  key={hex}
                  aria-hidden
                  className="size-4 rounded-full shadow-[0_0_0_2px_var(--color-white)]"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </span>
            {trial.name}
          </button>
        );
      })}
    </div>
    {trials.length < MAX_TRIALS && (
      <button
        type="button"
        onClick={onAdd}
        className="flex h-11 flex-none cursor-pointer items-center gap-1.5 rounded-xl px-3 text-[15px] font-bold text-brand-700 press hover:bg-brand-50 not-disabled:active:bg-brand-100 focus-visible:shadow-ring focus-visible:outline-none"
      >
        <Plus className="size-5" />
        New trial
      </button>
    )}
  </div>
);
