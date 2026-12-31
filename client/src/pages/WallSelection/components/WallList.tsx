import { Plus } from "lucide-react";
import type { Wall } from "@shared";

import { Button } from "@/components/ui";
import { WallRow } from "./WallRow";

export interface WallListProps {
  walls: Wall[];
  selectedId: string | null;
  renamingId: string | null;
  mergingId: string | null;
  onAddWall: () => void;
  onSelect: (id: string) => void;
  onMerge: (id: string) => void;
  onToggleHidden: (id: string) => void;
  onStartRename: (id: string) => void;
  onFinishRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const WallList = ({
  walls,
  selectedId,
  renamingId,
  mergingId,
  onAddWall,
  onSelect,
  onMerge,
  onToggleHidden,
  onStartRename,
  onFinishRename,
  onDelete,
  onClearAll,
}: WallListProps) => (
  <section aria-label="Sections" className="flex flex-col gap-3">
    <header className="flex items-center gap-2">
      <h2 className="font-display text-h5">Sections</h2>
      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-linen px-2 text-body-sm font-bold text-ink-soft">
        {walls.length}
      </span>
      <Button
        variant="outline"
        size="sm"
        className="ml-auto"
        onClick={onAddWall}
      >
        <Plus className="size-4" />
        Add section
      </Button>
    </header>
    {walls.length === 0 ? (
      <div className="flex flex-col gap-1 rounded-xl bg-linen px-4 py-6 text-center">
        <b className="text-[15px] text-ink">No sections yet</b>
        <p className="text-body-sm text-ink-soft">
          Outline the wall you want to paint with the polygon or brush tool.
        </p>
      </div>
    ) : (
      <>
        <ul className="flex flex-col gap-2">
          {walls.map((wall) => (
            <WallRow
              key={wall.id}
              wall={wall}
              isSelected={wall.id === selectedId}
              isRenaming={wall.id === renamingId}
              onSelect={() => onSelect(wall.id)}
              onMerge={walls.length > 1 ? () => onMerge(wall.id) : undefined}
              onAdd={
                mergingId && wall.id !== mergingId
                  ? () => onSelect(wall.id)
                  : undefined
              }
              onToggleHidden={() => onToggleHidden(wall.id)}
              onStartRename={() => onStartRename(wall.id)}
              onFinishRename={(name) => onFinishRename(wall.id, name)}
              onDelete={() => onDelete(wall.id)}
            />
          ))}
        </ul>
        <Button
          variant="ghost"
          size="sm"
          className="self-start"
          onClick={onClearAll}
        >
          Clear all sections
        </Button>
      </>
    )}
  </section>
);
