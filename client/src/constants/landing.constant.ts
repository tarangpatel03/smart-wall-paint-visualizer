import { Bookmark, Palette, Upload } from "lucide-react";
import {
  BrushIcon,
  CompareIcon,
  LayersIcon,
  PolygonIcon,
  SlidersIcon,
} from "@/components/ui/icons";
import type {
  BulletItem,
  ColourFilter,
  ColourSample,
  ExampleItem,
  FinishOption,
  IconItem,
  PaintCardItem,
  StepItem,
} from "@/types";

// Wall colour of the "before" photo in every preview.
export const ORIGINAL_WALL_COLOUR = "#CFC8BC";

export const SAMPLE_COLOURS: ColourSample[] = [
  {
    id: 0,
    name: "Sage Mist",
    code: "SW 6204",
    hex: "#A9C7C0",
    group: "Greens",
  },
  { id: 1, name: "Dusty Blush", code: "BR 214", hex: "#E3C9BE", group: "Warm" },
  {
    id: 2,
    name: "Soft Butter",
    code: "SW 6385",
    hex: "#E7D7A8",
    group: "Warm",
  },
  {
    id: 3,
    name: "Harbour Fog",
    code: "SW 7057",
    hex: "#C9D5E3",
    group: "Cool",
  },
  {
    id: 4,
    name: "Plum Whisper",
    code: "BR 331",
    hex: "#D9CCE3",
    group: "Cool",
  },
  {
    id: 5,
    name: "Oat Field",
    code: "SW 6107",
    hex: "#CDBFA6",
    group: "Neutrals",
  },
  { id: 6, name: "Fern", code: "SW 6178", hex: "#B9C9A6", group: "Greens" },
  { id: 7, name: "Apricot", code: "SW 6361", hex: "#E8B7A0", group: "Warm" },
  { id: 8, name: "Seaglass", code: "SW 6470", hex: "#B6D3CB", group: "Greens" },
  {
    id: 9,
    name: "Morning Sky",
    code: "SW 6232",
    hex: "#BCD2E3",
    group: "Cool",
  },
  {
    id: 10,
    name: "Cloud Grey",
    code: "SW 7015",
    hex: "#D6D3CE",
    group: "Neutrals",
  },
  {
    id: 11,
    name: "Linen White",
    code: "SW 7013",
    hex: "#EDE7DA",
    group: "Neutrals",
  },
];

export const COLOUR_FILTERS: ColourFilter[] = [
  "All",
  "Greens",
  "Neutrals",
  "Warm",
  "Cool",
];

export const FINISHES: FinishOption[] = [
  {
    name: "Matte",
    sheen: 0,
    glareWidth: 4,
    glareHeight: 3,
    glareOpacity: 0.08,
    glareBlurClassName: "blur-[3px]",
  },
  {
    name: "Satin",
    sheen: 0.12,
    glareWidth: 8,
    glareHeight: 5,
    glareOpacity: 0.35,
    glareBlurClassName: "blur-[2px]",
  },
  {
    name: "Gloss",
    sheen: 0.28,
    glareWidth: 12,
    glareHeight: 7,
    glareOpacity: 0.75,
    glareBlurClassName: "blur-[1px]",
  },
];

export const HERO_BULLETS: BulletItem[] = [
  {
    text: "Real paint colours, always with name and code",
    family: "sky",
    icon: Palette,
  },
  {
    text: "Brush or polygon tools to select each wall",
    family: "peach",
    icon: PolygonIcon,
  },
  {
    text: "Drag to compare before and after",
    family: "eucalyptus",
    icon: CompareIcon,
  },
];

export const HOW_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Upload",
    description: "Add a clear photo of your room. JPG, PNG or WebP.",
    family: "sky",
    icon: Upload,
  },
  {
    number: "02",
    title: "Select walls",
    description: "Trace each wall with the brush or the polygon tool.",
    family: "peach",
    icon: PolygonIcon,
  },
  {
    number: "03",
    title: "Pick colours",
    description: "Browse real paint colours, then set opacity and finish.",
    family: "butter",
    icon: Palette,
  },
  {
    number: "04",
    title: "Save",
    description: "Compare before and after, then save or download.",
    family: "aqua",
    icon: Bookmark,
  },
];

export const FEATURES: IconItem[] = [
  {
    title: "Brush and polygon tools",
    description: "Select walls your way. Undo, redo and edit points any time.",
    family: "sky",
    icon: BrushIcon,
  },
  {
    title: "Real paint colours",
    description: "Browse by colour family. Every swatch shows name and code.",
    family: "eucalyptus",
    icon: Palette,
  },
  {
    title: "Opacity and finish",
    description:
      "Try matte, satin or gloss and set how strong the colour looks.",
    family: "peach",
    icon: SlidersIcon,
  },
  {
    title: "Dual-tone walls",
    description: "Give two walls two different colours in the same photo.",
    family: "rose",
    icon: LayersIcon,
  },
  {
    title: "Before and after",
    description: "Drag the slider to compare your room with the new colour.",
    family: "lilac",
    icon: CompareIcon,
  },
  {
    title: "Save and download",
    description: "Keep your designs and download the result to share.",
    family: "aqua",
    icon: Bookmark,
  },
];

export const EXAMPLES: ExampleItem[] = [
  {
    room: "living",
    title: "Living room",
    family: "aqua",
    colour: SAMPLE_COLOURS[0],
    finish: FINISHES[0],
  },
  {
    room: "bedroom",
    title: "Bedroom",
    family: "rose",
    colour: SAMPLE_COLOURS[1],
    finish: FINISHES[1],
  },
  {
    room: "kitchen",
    title: "Kitchen",
    family: "butter",
    colour: SAMPLE_COLOURS[2],
    finish: FINISHES[2],
  },
];

export const PAINT_CARDS: PaintCardItem[] = [
  { name: "Oat", family: "oat", rotateClassName: "-rotate-[52deg]" },
  { name: "Butter", family: "butter", rotateClassName: "-rotate-[38deg]" },
  { name: "Peach", family: "peach", rotateClassName: "-rotate-[24deg]" },
  { name: "Rose", family: "rose", rotateClassName: "-rotate-[10deg]" },
  { name: "Lilac", family: "lilac", rotateClassName: "rotate-[4deg]" },
  { name: "Sky", family: "sky", rotateClassName: "rotate-[18deg]" },
  { name: "Aqua", family: "aqua", rotateClassName: "rotate-[32deg]" },
  {
    name: "Eucalyptus",
    family: "eucalyptus",
    rotateClassName: "rotate-[46deg]",
  },
];
