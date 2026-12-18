import type { ComponentType } from 'react'

import { BedroomScene } from '@/pages/Landing/components/BedroomScene'
import { KitchenScene } from '@/pages/Landing/components/KitchenScene'
import { LivingRoomScene } from '@/pages/Landing/components/LivingRoomScene'
import type { RoomProps, RoomSceneProps, RoomType } from '@/types/landing.type'

const SCENES: Record<RoomType, ComponentType<RoomSceneProps>> = {
  living: LivingRoomScene,
  bedroom: BedroomScene,
  kitchen: KitchenScene,
}

export const RoomScene = ({ room, ...sceneProps }: RoomProps) => {
  const Scene = SCENES[room]
  return <Scene {...sceneProps} />
}
