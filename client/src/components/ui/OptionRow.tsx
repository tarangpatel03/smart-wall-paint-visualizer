import { Pencil, Trash2 } from "lucide-react";
import type { ListOption } from "@shared";

import { Button } from "./Button";

export interface OptionRowProps {
  option: ListOption;
  isAsking: boolean;
  isBusy: boolean;
  onEdit: (option: ListOption) => void;
  onAskRemove: (id: string) => void;
  onRemove: (id: string) => void;
  onKeep: () => void;
}

export const OptionRow = ({
  option,
  isAsking,
  isBusy,
  onEdit,
  onAskRemove,
  onRemove,
  onKeep,
}: OptionRowProps) => (
  <li className="flex min-h-12 items-center gap-2.5 border-b border-line py-1.5 last:border-b-0">
    {option.dotHex && (
      <span
        className="size-4 flex-none rounded-full"
        style={{ backgroundColor: option.dotHex }}
      />
    )}
    <span className="min-w-0 flex-1 truncate text-body font-medium">
      {isAsking ? `Remove “${option.name}”?` : option.name}
    </span>
    {isAsking ? (
      <>
        <Button
          size="sm"
          disabled={isBusy}
          onClick={() => onRemove(option.id)}
          className="bg-error text-white shadow-none hover:bg-error/90"
        >
          Remove
        </Button>
        <Button size="sm" variant="outline" onClick={onKeep}>
          Keep
        </Button>
      </>
    ) : (
      <>
        <Button
          size="sm"
          variant="outline"
          iconOnly
          aria-label={`Edit ${option.name}`}
          disabled={isBusy}
          onClick={() => onEdit(option)}
        >
          <Pencil />
        </Button>
        <Button
          size="sm"
          variant="outline"
          iconOnly
          aria-label={`Remove ${option.name}`}
          disabled={isBusy}
          onClick={() => onAskRemove(option.id)}
        >
          <Trash2 />
        </Button>
      </>
    )}
  </li>
);
