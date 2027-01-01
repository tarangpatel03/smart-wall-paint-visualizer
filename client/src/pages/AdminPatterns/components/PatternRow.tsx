import { Pencil, Trash2 } from "lucide-react";
import type { Pattern } from "@shared";

import { Button, Tag } from "@/components/ui";
import {
  ADMIN_COLOUR_STATUS_FAMILY,
  ADMIN_PATTERN_GRID_CLASS,
  PATTERN_KIND_LABELS,
} from "@/constants";

export interface PatternRowProps {
  pattern: Pattern;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellLabelClassName = "text-caption text-ink-muted lg:hidden";

export const PatternRow = ({ pattern, onEdit, onDelete }: PatternRowProps) => (
  <li
    className={`flex flex-col gap-3 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line lg:rounded-none lg:bg-transparent lg:px-5 lg:py-3.5 lg:shadow-none lg:ring-0 ${ADMIN_PATTERN_GRID_CLASS}`}
  >
    <div className="flex min-w-0 items-center gap-3">
      <img
        src={pattern.imageUrl}
        alt=""
        className="size-11 flex-none rounded-xl bg-linen object-cover"
      />
      <div className="flex min-w-0 flex-col">
        <b className="truncate text-body font-bold">{pattern.name}</b>
        <span className="truncate text-caption text-ink-muted">
          {pattern.description}
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2 lg:block">
      <span className={cellLabelClassName}>Type</span>
      <span className="text-body-sm">{PATTERN_KIND_LABELS[pattern.kind]}</span>
    </div>
    <div className="flex items-center gap-2 lg:block">
      <span className={cellLabelClassName}>Style</span>
      <span className="text-body-sm">{pattern.style}</span>
    </div>
    <div className="flex items-center gap-2">
      <span className={cellLabelClassName}>Status</span>
      <Tag family={ADMIN_COLOUR_STATUS_FAMILY[pattern.status]}>
        {pattern.status}
      </Tag>
    </div>
    <div className="flex justify-end gap-1.5">
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label={`Edit ${pattern.name}`}
        onClick={() => onEdit(pattern.id)}
      >
        <Pencil />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label={`Remove ${pattern.name}`}
        className="text-error"
        onClick={() => onDelete(pattern.id)}
      >
        <Trash2 />
      </Button>
    </div>
  </li>
);
