import type { DesignItem, DesignSortOption, NamedColour } from "@/types";

// Temporary mock data until saved designs come from the backend.
export const MOCK_DESIGNS: DesignItem[] = [
  {
    id: 1,
    title: "Living room",
    savedLabel: "Saved 16 Dec",
    savedOrder: 8,
    room: "living",
    family: "aqua",
    wallColour: "#A9C7C0",
    colours: ["#A9C7C0", "#E7D7A8", "#C9D5E3"],
    isFavourite: true,
  },
  {
    id: 2,
    title: "Master bedroom",
    savedLabel: "Saved 3 Dec",
    savedOrder: 7,
    room: "bedroom",
    family: "rose",
    wallColour: "#E3C9BE",
    colours: ["#E3C9BE", "#D9CCE3", "#EDE7DA"],
    isFavourite: false,
  },
  {
    id: 3,
    title: "Kitchen",
    savedLabel: "Saved 21 Nov",
    savedOrder: 6,
    room: "kitchen",
    family: "butter",
    wallColour: "#E7D7A8",
    colours: ["#E7D7A8", "#B6D3CB", "#D6D3CE"],
    isFavourite: true,
  },
  {
    id: 4,
    title: "Hallway",
    savedLabel: "Saved 9 Nov",
    savedOrder: 5,
    room: "living",
    family: "sky",
    wallColour: "#C9D5E3",
    colours: ["#C9D5E3", "#EDE7DA", "#CDBFA6"],
    isFavourite: false,
  },
  {
    id: 5,
    title: "Kids room",
    savedLabel: "Saved 28 Oct",
    savedOrder: 4,
    room: "bedroom",
    family: "lilac",
    wallColour: "#D9CCE3",
    colours: ["#D9CCE3", "#E8B7A0", "#E7D7A8"],
    isFavourite: false,
  },
  {
    id: 6,
    title: "Home office",
    savedLabel: "Saved 14 Oct",
    savedOrder: 3,
    room: "living",
    family: "eucalyptus",
    wallColour: "#B9C9A6",
    colours: ["#B9C9A6", "#CDBFA6", "#EDE7DA"],
    isFavourite: true,
  },
  {
    id: 7,
    title: "Dining room",
    savedLabel: "Saved 2 Oct",
    savedOrder: 2,
    room: "kitchen",
    family: "peach",
    wallColour: "#E8B7A0",
    colours: ["#E8B7A0", "#E3C9BE", "#B9C9A6"],
    isFavourite: false,
  },
  {
    id: 8,
    title: "Bathroom",
    savedLabel: "Saved 19 Sep",
    savedOrder: 1,
    room: "kitchen",
    family: "aqua",
    wallColour: "#B6D3CB",
    colours: ["#B6D3CB", "#C9D5E3", "#EDE7DA"],
    isFavourite: false,
  },
];

export const MOCK_FAVOURITE_COLOURS: NamedColour[] = [
  { name: "Sage Mist", code: "SW 6204", hex: "#A9C7C0" },
  { name: "Dusty Blush", code: "BR 214", hex: "#E3C9BE" },
  { name: "Soft Butter", code: "SW 6385", hex: "#E7D7A8" },
  { name: "Harbour Fog", code: "SW 7057", hex: "#C9D5E3" },
  { name: "Plum Whisper", code: "BR 331", hex: "#D9CCE3" },
  { name: "Oat Field", code: "SW 6107", hex: "#CDBFA6" },
];

export const DESIGN_SORT_OPTIONS: DesignSortOption[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "Name A to Z" },
];

export const TOAST_DURATION_MS = 4500;

export const DASHBOARD_SUBLINES = {
  loading: "Getting your designs ready…",
  empty: "Let us paint your first room. It only takes a few minutes.",
  default:
    "Here are your saved designs. Open one to keep painting, or start a new room.",
} as const;
