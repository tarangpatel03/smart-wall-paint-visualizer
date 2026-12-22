import { ADMIN_USERS } from "./adminUser.constant";
import type { AdminDesign, AdminDesignFilters, AdminDesignSort } from "@/types";

export const ADMIN_DESIGNS_LOAD_MS = 900;
export const ADMIN_DESIGNS_TOTAL = 862;

export const ALL_OWNERS = "All owners";

export const ADMIN_DESIGN_OWNER_FILTERS = [
  ALL_OWNERS,
  ...ADMIN_USERS.map((user) => user.name),
];

export const ADMIN_DESIGN_SORTS: AdminDesignSort[] = [
  "Newest first",
  "Owner A to Z",
];

export const EMPTY_ADMIN_DESIGN_FILTERS: AdminDesignFilters = {
  query: "",
  owner: ALL_OWNERS,
  sort: "Newest first",
};

// Every design also uses these two neutrals next to its wall colour.
export const ADMIN_DESIGN_TRIM_COLOURS = ["#F1EEE9", "#CDBFA6"];

export const ADMIN_DESIGN_GRID_CLASS =
  "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export const ADMIN_DESIGNS: AdminDesign[] = [
  {
    id: 1,
    title: "Living room refresh",
    ownerId: 2,
    date: "Dec 14, 2026",
    room: "living",
    wallColour: "#A9C7C0",
  },
  {
    id: 2,
    title: "Bedroom calm",
    ownerId: 3,
    date: "Dec 13, 2026",
    room: "bedroom",
    wallColour: "#E3C9BE",
  },
  {
    id: 3,
    title: "Kitchen glow",
    ownerId: 4,
    date: "Dec 12, 2026",
    room: "kitchen",
    wallColour: "#E7D7A8",
  },
  {
    id: 4,
    title: "Hallway",
    ownerId: 5,
    date: "Dec 10, 2026",
    room: "living",
    wallColour: "#C9D5E3",
  },
  {
    id: 5,
    title: "Nursery",
    ownerId: 6,
    date: "Dec 9, 2026",
    room: "bedroom",
    wallColour: "#EBC6C9",
  },
  {
    id: 6,
    title: "Study",
    ownerId: 7,
    date: "Dec 7, 2026",
    room: "living",
    wallColour: "#D9CCE3",
  },
  {
    id: 7,
    title: "Dining room",
    ownerId: 8,
    date: "Dec 5, 2026",
    room: "kitchen",
    wallColour: "#CDBFA6",
  },
  {
    id: 8,
    title: "Guest room",
    ownerId: 1,
    date: "Dec 2, 2026",
    room: "bedroom",
    wallColour: "#F1EEE9",
  },
];
