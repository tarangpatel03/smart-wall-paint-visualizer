import type { ComponentType } from "react";

import type { IconProps } from "./icon.type";
import type { TagFamily } from "./tag.type";

export type ColourGroup =
  "Greens" | "Blues" | "Neutrals" | "Reds" | "Oranges" | "Yellows" | "Purples";

export type ColourFilter = "All" | ColourGroup;

export interface ColourSample {
  id: number;
  name: string;
  code: string;
  hex: string;
  group: ColourGroup;
}

export type FinishName = "Matte" | "Satin" | "Gloss";

export interface FinishOption {
  name: FinishName;
  sheen: number;
  glareWidth: number;
  glareHeight: number;
  glareOpacity: number;
  glareBlurClassName: string;
}

export type RoomType = "living" | "bedroom" | "kitchen";

export interface RoomPhoto {
  src: string;
  width: number;
  height: number;
  walls: string;
  cutouts: string;
}

export interface RoomProps {
  room: RoomType;
  // Leave out to show the photo unpainted.
  wallColour?: string;
  sheen?: number;
}

export interface BulletItem {
  text: string;
  family: TagFamily;
  icon: ComponentType<IconProps>;
}

export interface IconItem {
  title: string;
  description: string;
  family: TagFamily;
  icon: ComponentType<IconProps>;
}

export interface StepItem extends IconItem {
  number: string;
}

export interface ExampleItem {
  room: RoomType;
  title: string;
  family: TagFamily;
  colour: ColourSample;
  finish: FinishOption;
}

export interface PaintCardItem {
  name: string;
  family: TagFamily;
  rotateClassName: string;
}
