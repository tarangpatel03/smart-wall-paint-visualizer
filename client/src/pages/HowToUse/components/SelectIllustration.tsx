import { RoomScene } from "@/components/ui/room";
import { ROOM_PHOTOS } from "@/constants";

const { width, height } = ROOM_PHOTOS.bedroom;

// The bedroom's main wall, traced in the photo's own units.
const WALL_POINTS = "M270 614L1125 647L1128 900L1145 1030L1111 1032L270 992Z";

const CORNERS = [
  { x: 270, y: 614 },
  { x: 1125, y: 647 },
  { x: 1111, y: 1032 },
  { x: 270, y: 992 },
];

export const SelectIllustration = () => (
  <>
    <RoomScene room="bedroom" />
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <path
        d={WALL_POINTS}
        className="fill-brand-600/15 stroke-white stroke-4 [stroke-dasharray:7_5] [vector-effect:non-scaling-stroke]"
      />
      <path
        d={WALL_POINTS}
        className="fill-none stroke-brand-600 stroke-2 [stroke-dasharray:7_5] [vector-effect:non-scaling-stroke]"
      />
      {CORNERS.map(({ x, y }) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="30"
          className="fill-white stroke-brand-600 stroke-2 [vector-effect:non-scaling-stroke]"
        />
      ))}
    </svg>
  </>
);
