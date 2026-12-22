import { useId } from "react";

import type { RoomSceneProps } from "@/types";

export const LivingRoomScene = ({ wallColour, sheen = 0 }: RoomSceneProps) => {
  const gradientId = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 block size-full"
    >
      <rect width="320" height="200" fill={wallColour} />
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.42" stopColor="#fff" stopOpacity={sheen} />
          <stop offset="0.62" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="320" height="134" fill={`url(#${gradientId})`} />
      <rect y="138" width="320" height="62" fill="#D8C3A0" />
      <path
        d="M0 152H320M0 168H320M0 184H320"
        stroke="#C9B28B"
        strokeWidth="1"
      />
      <rect y="132" width="320" height="8" fill="#FBF8F2" />
      <rect x="206" y="26" width="78" height="76" rx="5" fill="#fff" />
      <rect x="211" y="31" width="68" height="66" rx="3" fill="#D9EAF6" />
      <path d="M245 31v66M211 64h68" stroke="#fff" strokeWidth="3" />
      <path d="M211 97l30-24 20 24z" fill="#fff" opacity=".35" />
      <rect x="52" y="30" width="56" height="42" rx="3" fill="#fff" />
      <rect x="57" y="35" width="46" height="32" rx="2" fill="#F4E6CF" />
      <circle cx="72" cy="50" r="9" fill="#E9A07C" />
      <path d="M57 67l16-12 12 8 8-6 10 10z" fill="#84B57A" />
      <ellipse cx="110" cy="178" rx="92" ry="11" fill="#EFE2CC" />
      <rect x="40" y="82" width="140" height="42" rx="16" fill="#7C8FA6" />
      <rect x="34" y="100" width="150" height="36" rx="14" fill="#7C8FA6" />
      <rect
        x="50"
        y="98"
        width="58"
        height="26"
        rx="10"
        fill="#fff"
        opacity=".18"
      />
      <rect
        x="112"
        y="98"
        width="58"
        height="26"
        rx="10"
        fill="#fff"
        opacity=".18"
      />
      <rect x="48" y="136" width="6" height="10" rx="2" fill="#6B5A44" />
      <rect x="164" y="136" width="6" height="10" rx="2" fill="#6B5A44" />
      <rect x="64" y="90" width="26" height="22" rx="7" fill="#F2B98F" />
      <rect x="146" y="92" width="24" height="20" rx="7" fill="#F6E9BE" />
      <path d="M226 106v32" stroke="#6B5A44" strokeWidth="2.5" />
      <path d="M254 140h26l-3 -22h-20z" fill="#C86A44" />
      <path
        d="M267 118c-14-4-18-20-12-30 8 6 12 14 12 30zM267 118c12-4 18-18 12-30-9 6-13 16-12 30z"
        fill="#6FA070"
      />
      <path d="M267 118c-2-12 0-24 4-34 5 10 4 22-4 34z" fill="#86B67C" />
    </svg>
  );
};
