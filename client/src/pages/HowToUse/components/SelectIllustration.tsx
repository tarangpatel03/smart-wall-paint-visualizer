import { RoomScene } from "@/components/ui/room";
import { ORIGINAL_WALL_COLOUR } from "@/constants";

const WALL_POINTS = "M10 8 L200 8 L200 128 L10 128z";

const CORNERS = [
  { x: 10, y: 8 },
  { x: 200, y: 8 },
  { x: 200, y: 128 },
  { x: 10, y: 128 },
];

export const SelectIllustration = () => (
  <>
    <RoomScene room="living" wallColour={ORIGINAL_WALL_COLOUR} />
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="none"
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
          r="5"
          className="fill-white stroke-brand-600 stroke-2"
        />
      ))}
    </svg>
  </>
);
