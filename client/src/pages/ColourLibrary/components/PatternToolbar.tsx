import { Search } from "lucide-react";

import { PatternStyleSelect } from "@/components/ui";

export interface PatternToolbarProps {
  search: string;
  style: string;
  onSearchChange: (search: string) => void;
  onStyleChange: (style: string) => void;
}

export const PatternToolbar = ({
  search,
  style,
  onSearchChange,
  onStyleChange,
}: PatternToolbarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <label className="flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-xl bg-surface px-3.5 shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600),0_0_0_3px_rgb(95_120_203/0.35)] max-sm:basis-full sm:max-w-[420px]">
      <Search className="size-5 flex-none text-ink-muted" />
      <input
        type="search"
        value={search}
        placeholder="Search pattern name"
        aria-label="Search patterns"
        onChange={(event) => onSearchChange(event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent text-body font-medium outline-none placeholder:font-normal placeholder:text-ink-muted"
      />
    </label>
    <PatternStyleSelect
      value={style}
      onChange={onStyleChange}
      className="h-12 w-[210px]"
    />
  </div>
);
