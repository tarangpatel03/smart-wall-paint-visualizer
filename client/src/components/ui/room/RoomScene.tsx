import type { ComponentType } from "react";

import { BedroomScene } from "./BedroomScene";
import { KitchenScene } from "./KitchenScene";
import { LivingRoomScene } from "./LivingRoomScene";
import type { RoomProps, RoomSceneProps, RoomType } from "@/types";

const SCENES: Record<RoomType, ComponentType<RoomSceneProps>> = {
  living: LivingRoomScene,
  bedroom: BedroomScene,
  kitchen: KitchenScene,
};

export const RoomScene = ({ room, ...sceneProps }: RoomProps) => {
  const Scene = SCENES[room];
  return <Scene {...sceneProps} />;
};
