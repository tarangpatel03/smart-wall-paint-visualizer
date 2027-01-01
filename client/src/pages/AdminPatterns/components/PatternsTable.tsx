import type { Pattern } from "@shared";

import { ADMIN_PATTERN_GRID_CLASS } from "@/constants";
import { PatternRow } from "./PatternRow";

export interface PatternsTableProps {
  patterns: Pattern[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const PatternsTable = ({
  patterns,
  onEdit,
  onDelete,
}: PatternsTableProps) => (
  <div className="lg:overflow-hidden lg:rounded-2xl lg:bg-surface lg:shadow-sm lg:ring-1 lg:ring-line">
    <div
      aria-hidden="true"
      className={`hidden border-b-[1.5px] border-line bg-linen px-5 py-3 text-caption font-bold text-ink-soft ${ADMIN_PATTERN_GRID_CLASS}`}
    >
      <span>Pattern</span>
      <span>Type</span>
      <span>Style</span>
      <span>Status</span>
      <span className="text-right">Actions</span>
    </div>
    <ul
      aria-label="Patterns"
      className="flex flex-col gap-3 lg:gap-0 lg:divide-y-[1.5px] lg:divide-line"
    >
      {patterns.map((pattern) => (
        <PatternRow
          key={pattern.id}
          pattern={pattern}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  </div>
);
