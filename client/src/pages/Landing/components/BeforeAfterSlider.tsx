import { useState } from "react";
import type { CSSProperties } from "react";

import { CompareIcon } from "@/components/ui/icons";
import { Tag } from "@/components/ui";
import { useCompareSlider } from "@/hooks";
import { RoomScene } from "@/components/ui/room";
import type { RoomType } from "@/types";

export interface BeforeAfterSliderProps {
  room: RoomType;
  wallColour: string;
  sheen?: number;
  className?: string;
  // Sweeps the divider once on load, to show it can be dragged.
  isSweeping?: boolean;
}

// The knob stays fully inside the frame. The divider line and the split run edge to edge.
const KNOB_LEFT = "left-[calc(22px_+_(100%_-_44px)_*_var(--slider-position))]";
const LINE_LEFT = "left-[calc(100%_*_var(--slider-position))]";

export const BeforeAfterSlider = ({
  room,
  wallColour,
  sheen = 0,
  className = "",
  isSweeping = false,
}: BeforeAfterSliderProps) => {
  const { position, handleChange } = useCompareSlider();
  // The first touch or key stops the sweep for good.
  const [isTouched, setIsTouched] = useState(false);
  const stopSweep = () => setIsTouched(true);
  // The one runtime value Tailwind cannot know in advance. Everything else is a class.
  const positionStyle = {
    "--slider-position": position / 100,
  } as CSSProperties;

  return (
    <div
      style={positionStyle}
      className={`group relative isolate overflow-hidden bg-white ${isSweeping && !isTouched ? "motion-safe:animate-sweep" : ""} ${className}`}
    >
      <RoomScene room={room} wallColour={wallColour} sheen={sheen} />
      <div className="absolute inset-0 [clip-path:inset(0_calc(100%_-_100%_*_var(--slider-position))_0_0)]">
        <RoomScene room={room} />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -ml-[1.5px] w-[3px] bg-white shadow-[0_0_8px_rgb(0_0_0/0.3)] ${LINE_LEFT}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -mt-[22px] -ml-[22px] flex size-11 items-center justify-center rounded-full bg-white text-brand-700 shadow-md group-focus-within:shadow-ring ${KNOB_LEFT}`}
      >
        <CompareIcon className="size-6" />
      </div>
      <Tag
        family="sky"
        className="pointer-events-none absolute bottom-3.5 left-3.5 shadow-[0_1px_3px_rgb(0_0_0/0.15)]"
      >
        Before
      </Tag>
      <Tag
        family="eucalyptus"
        className="pointer-events-none absolute right-3.5 bottom-3.5 shadow-[0_1px_3px_rgb(0_0_0/0.15)]"
      >
        After
      </Tag>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={handleChange}
        onPointerDown={stopSweep}
        onKeyDown={stopSweep}
        aria-label="Drag to compare before and after"
        className="absolute inset-0 size-full cursor-ew-resize appearance-none bg-transparent opacity-0 [&::-moz-range-thumb]:h-[1200px] [&::-moz-range-thumb]:w-11 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:h-[1200px] [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:appearance-none"
      />
    </div>
  );
};
