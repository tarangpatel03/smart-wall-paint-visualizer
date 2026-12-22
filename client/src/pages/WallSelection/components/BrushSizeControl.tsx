import { BRUSH_SIZE_MAX, BRUSH_SIZE_MIN } from "@/constants";

export interface BrushSizeControlProps {
  value: number;
  onChange: (value: number) => void;
}

export const BrushSizeControl = ({
  value,
  onChange,
}: BrushSizeControlProps) => (
  <label className="flex items-center gap-3 rounded-xl bg-surface px-4 py-2.5 shadow-[inset_0_0_0_1.5px_var(--color-line)]">
    <span className="text-body-sm font-bold text-ink">Brush size</span>
    <input
      type="range"
      min={BRUSH_SIZE_MIN}
      max={BRUSH_SIZE_MAX}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="h-2 min-w-0 flex-1 cursor-pointer accent-brand-600"
    />
    <span className="w-14 text-right font-mono text-[15px] font-medium text-ink-soft">
      {value} px
    </span>
  </label>
);
