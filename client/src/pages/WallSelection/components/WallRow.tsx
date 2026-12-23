import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import type { Wall } from "@shared";

import { Switch } from "@/components/ui";
import { WALL_CLIP_LABEL, WALL_NAME_MAX_LENGTH } from "@/constants";
import { getWallSubtitle } from "@/utils";

export interface WallRowProps {
  wall: Wall;
  isSelected: boolean;
  isRenaming: boolean;
  // The model found a wall, so drawn walls can keep only wall pixels.
  canClip: boolean;
  onSelect: () => void;
  onToggleHidden: () => void;
  onStartRename: () => void;
  onFinishRename: (name: string) => void;
  onDelete: () => void;
  onToggleClip: () => void;
}

const ACTION_CLASSES =
  "inline-flex size-9 flex-none cursor-pointer items-center justify-center rounded-lg text-ink-soft hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none";

export const WallRow = ({
  wall,
  isSelected,
  isRenaming,
  canClip,
  onSelect,
  onToggleHidden,
  onStartRename,
  onFinishRename,
  onDelete,
  onToggleClip,
}: WallRowProps) => {
  const [draftName, setDraftName] = useState(wall.name);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") onFinishRename(draftName);
    if (event.key === "Escape") onFinishRename(wall.name);
  };

  return (
    <li
      className={`flex flex-wrap items-center gap-2 rounded-xl p-2 ${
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
          aria-label="Wall name"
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
      {canClip && wall.kind !== "segment" && (
        <Switch
          checked={wall.label === WALL_CLIP_LABEL}
          onChange={onToggleClip}
          className="h-9! basis-full pl-11"
        >
          Wall pixels only
        </Switch>
      )}
    </li>
  );
};
