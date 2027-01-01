import type { Colour } from "@shared";

export interface SwatchRowProps {
  colours: Colour[];
  selectedId: string | undefined;
  onSelect: (id: string) => void;
}

export const SwatchRow = ({
  colours,
  selectedId,
  onSelect,
}: SwatchRowProps) => (
  <div className="grid grid-cols-6 gap-2">
    {colours.map((item) => (
      <button
        key={item.id}
        type="button"
        title={item.name}
        aria-label={`${item.name}, ${item.code}`}
        aria-pressed={item.id === selectedId}
        onClick={() => onSelect(item.id)}
        style={{ backgroundColor: item.hex }}
        className={`h-11 cursor-pointer rounded-[10px] shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.1)] focus-visible:shadow-ring focus-visible:outline-none ${
          item.id === selectedId
            ? "ring-2 ring-brand-600 ring-offset-2 ring-offset-surface"
            : ""
        }`}
      />
    ))}
  </div>
);
