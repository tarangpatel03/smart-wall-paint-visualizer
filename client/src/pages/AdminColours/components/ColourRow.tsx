import { Pencil, Trash2 } from "lucide-react";
import type { Colour } from "@shared";

import { Button, ColourBlock, Tag } from "@/components/ui";
import {
  ADMIN_COLOUR_GRID_CLASS,
  ADMIN_COLOUR_STATUS_FAMILY,
  ADMIN_COLOUR_TAG_FAMILY,
} from "@/constants";

export interface ColourRowProps {
  colour: Colour;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellLabelClassName = "text-caption text-ink-muted lg:hidden";

export const ColourRow = ({ colour, onEdit, onDelete }: ColourRowProps) => (
  <li
    className={`flex flex-col gap-3 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line lg:rounded-none lg:bg-transparent lg:px-5 lg:py-3.5 lg:shadow-none lg:ring-0 ${ADMIN_COLOUR_GRID_CLASS}`}
  >
    <div className="flex min-w-0 items-center gap-3">
      <ColourBlock
        hex={colour.hex}
        label={`${colour.name} swatch`}
        className="size-11 flex-none rounded-xl"
      />
      <div className="flex min-w-0 flex-col">
        <b className="truncate text-body font-bold">{colour.name}</b>
        <span className="font-mono text-caption text-ink-muted">
          {colour.code}
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2 lg:block">
      <span className={cellLabelClassName}>HEX</span>
      <span className="font-mono text-body-sm">{colour.hex}</span>
    </div>
    <div className="flex items-center gap-2 lg:block">
      <span className={cellLabelClassName}>Brand</span>
      <span className="text-body-sm">{colour.brand}</span>
    </div>
    <div className="flex flex-wrap items-center gap-1.5">
      <span className={cellLabelClassName}>Finishes</span>
      {colour.finishes.map((finish) => (
        <Tag key={finish} family="oat">
          {finish}
        </Tag>
      ))}
    </div>
    <div className="flex flex-wrap items-center gap-1.5 lg:hidden xl:flex">
      <span className={cellLabelClassName}>Tags</span>
      {colour.categories.map((tag) => (
        <Tag key={tag} family={ADMIN_COLOUR_TAG_FAMILY[tag] ?? "oat"}>
          {tag}
        </Tag>
      ))}
    </div>
    <div className="flex items-center gap-2">
      <span className={cellLabelClassName}>Status</span>
      <Tag family={ADMIN_COLOUR_STATUS_FAMILY[colour.status]}>
        {colour.status}
      </Tag>
    </div>
    <div className="flex justify-end gap-1.5">
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label={`Edit ${colour.name}`}
        onClick={() => onEdit(colour.id)}
      >
        <Pencil />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label={`Remove ${colour.name}`}
        className="text-error"
        onClick={() => onDelete(colour.id)}
      >
        <Trash2 />
      </Button>
    </div>
  </li>
);
