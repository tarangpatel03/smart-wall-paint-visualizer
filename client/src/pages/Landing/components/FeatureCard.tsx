import { ChipCard } from '@/components/ui/ChipCard'
import type { IconItem } from '@/types/landing.type'
import { TAG_FAMILY_CLASSES } from '@/utils/tag.util'

export const FeatureCard = ({ title, description, family, icon: Icon }: IconItem) => (
  <ChipCard family={family}>
    <div className="flex items-start gap-4 py-[22px] pr-[22px] pl-8">
      <span
        className={`flex size-11 flex-none items-center justify-center rounded-xl ${TAG_FAMILY_CLASSES[family].tile}`}
      >
        <Icon className="size-[22px]" />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="text-h5">{title}</h3>
        <p className="text-body-sm text-ink-soft">{description}</p>
      </div>
    </div>
  </ChipCard>
)
