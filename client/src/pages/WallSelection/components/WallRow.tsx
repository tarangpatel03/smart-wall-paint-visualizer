import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Combine, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import type { Wall } from "@shared";

import { WALL_NAME_MAX_LENGTH } from "@/constants";
import { getWallSubtitle } from "@/utils";

export interface WallRowProps {
  wall: Wall;
  isSelected: boolean;
  isRenaming: boolean;
  onSelect: () => void;
  // Missing when there is nothing to merge with.
  onMerge?: () => void;
  // Set on the other rows while one area waits to be merged into; shows in place of Merge.
  onAdd?: () => void;
  onToggleHidden: () => void;
  onStartRename: () => void;
  onFinishRename: (name: string) => void;
  onDelete: () => void;
}

const ACTION_CLASSES =
  "inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-lg text-ink-soft hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none";

export const WallRow = ({
  wall,
  isSelected,
  isRenaming,
  onSelect,
  onMerge,
  onAdd,
  onToggleHidden,
  onStartRename,
  onFinishRename,
  onDelete,
}: WallRowProps) => {
  const [draftName, setDraftName] = useState(wall.name);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") onFinishRename(draftName);
    if (event.key === "Escape") onFinishRename(wall.name);
  };

  return (
    <li
      className={`flex flex-wrap items-center gap-1.5 rounded-xl p-2 ${
        isSelected
          ? "bg-brand-50 shadow-[inset_4px_0_0_var(--color-brand-600)]"
          : "bg-surface hover:bg-linen"
      } ${wall.isHidden ? "opacity-70" : ""}`}
    >
      <span className="inline-flex size-9 flex-none items-center justify-center rounded-[10px] bg-butter font-display text-lg leading-none text-butter-ink">
        {wall.no}
      </span>
      {isRenaming ? (
        <input
          autoFocus
          value={draftName}
          maxLength={WALL_NAME_MAX_LENGTH}
          aria-label="Section name"
          onChange={(event) => setDraftName(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => onFinishRename(draftName)}
          className="h-9 min-w-0 flex-1 rounded-lg bg-surface px-2.5 text-[15px] font-bold shadow-[inset_0_0_0_2px_var(--color-brand-600)] outline-none"
        />
      ) : (
        <button
          type="button"
          aria-pressed={isSelected}
          onClick={onSelect}
          className="flex min-w-0 flex-1 cursor-pointer flex-col text-left focus-visible:shadow-ring focus-visible:outline-none"
        >
          <span className="truncate text-[15px] font-bold text-ink">
            {wall.name}
          </span>
          <span className="truncate text-body-sm text-ink-muted">
            {getWallSubtitle(wall)}
          </span>
        </button>
      )}
      {onAdd ? (
        <button
          type="button"
          aria-label={`Add ${wall.name} to the area being merged`}
          title="Add"
          onClick={onAdd}
          className="inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-lg bg-brand-600 text-white focus-visible:shadow-ring focus-visible:outline-none"
        >
          <Plus className="size-5" />
        </button>
      ) : onMerge ? (
        <button
          type="button"
          aria-label={`Merge another area into ${wall.name}`}
          title="Merge"
          onClick={onMerge}
          className={ACTION_CLASSES}
        >
          <Combine className="size-5" />
        </button>
      ) : null}
      <button
        type="button"
        aria-label={wall.isHidden ? `Show ${wall.name}` : `Hide ${wall.name}`}
        onClick={onToggleHidden}
        className={ACTION_CLASSES}
      >
        {wall.isHidden ? (
          <EyeOff className="size-5" />
        ) : (
          <Eye className="size-5" />
        )}
      </button>
      <button
        type="button"
        aria-label={`Rename ${wall.name}`}
        onClick={() => {
          setDraftName(wall.name);
          onStartRename();
        }}
        className={ACTION_CLASSES}
      >
        <Pencil className="size-5" />
      </button>
      <button
        type="button"
        aria-label={`Delete ${wall.name}`}
        onClick={onDelete}
        className={ACTION_CLASSES}
      >
        <Trash2 className="size-5" />
      </button>
    </li>
  );
};
