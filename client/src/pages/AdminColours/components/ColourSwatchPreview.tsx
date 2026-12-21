import { ColourBlock } from '@/components/ui/ColourBlock'
import { Tag } from '@/components/ui/Tag'
import { isValidHex } from '@/utils/adminColour.util'
import type { AdminColourForm } from '@/types/adminColour.type'

export interface ColourSwatchPreviewProps {
  form: AdminColourForm
}

// Shows the colour as the library card will show it.
export const ColourSwatchPreview = ({ form }: ColourSwatchPreviewProps) => (
  <div className="flex flex-col gap-2.5">
    <span className="text-body-sm font-semibold">Swatch preview</span>
    <div className="overflow-hidden rounded-2xl bg-surface shadow-md ring-1 ring-line">
      <ColourBlock hex={isValidHex(form.hex) ? form.hex : '#FFFFFF'} className="h-[120px] w-full" />
      <div className="flex flex-col gap-0.5 px-3.5 pt-3 pb-3.5">
        <b className="truncate font-display text-body font-normal">{form.name.trim() || 'Colour name'}</b>
        <span className="font-mono text-caption text-ink-soft">
          {form.hex} · {form.code.trim() || 'CODE'}
        </span>
        <span className="text-caption text-ink-muted">{form.brand}</span>
        <span className="mt-1.5 flex flex-wrap gap-1">
          {form.finishes.map((finish) => (
            <Tag key={finish} family="oat">
              {finish}
            </Tag>
          ))}
        </span>
      </div>
    </div>
    <span className="text-caption text-ink-muted">This is how the colour card looks in the library.</span>
  </div>
)
