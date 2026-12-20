import type { ComponentType } from 'react'

import { BedroomScene } from '@/components/ui/room/BedroomScene'
import { KitchenScene } from '@/components/ui/room/KitchenScene'
import { LivingRoomScene } from '@/components/ui/room/LivingRoomScene'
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
