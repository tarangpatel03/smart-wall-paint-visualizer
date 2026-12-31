import { useId } from "react";

import { ROOM_PHOTOS } from "@/constants";
import type { RoomProps } from "@/types";

export const RoomScene = ({ room, wallColour, sheen = 0 }: RoomProps) => {
  const id = useId().replace(/:/g, "");
  const { src, width, height, walls, cutouts } = ROOM_PHOTOS[room];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 isolate block size-full"
    >
      <image href={src} width={width} height={height} />
      {wallColour && (
        <>
          <defs>
            <mask
              id={`${id}-mask`}
              maskUnits="userSpaceOnUse"
              width={width}
              height={height}
            >
              <path d={walls} fill="#fff" />
              <path d={cutouts} fill="#000" />
            </mask>
            <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.42" stopColor="#fff" stopOpacity={sheen} />
              <stop offset="0.62" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Multiply keeps the photo's light and shadow. A masked group isolates
              its children, so the blend goes on the group. */}
          <g mask={`url(#${id}-mask)`} className="mix-blend-multiply">
            <rect width={width} height={height} fill={wallColour} />
          </g>
          <g mask={`url(#${id}-mask)`}>
            <rect width={width} height={height} fill={`url(#${id}-sheen)`} />
          </g>
        </>
      )}
    </svg>
  );
};
