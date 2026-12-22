import { useId } from "react";

import type { RoomSceneProps } from "@/types";

export const KitchenScene = ({ wallColour, sheen = 0 }: RoomSceneProps) => {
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
      <rect y="150" width="320" height="50" fill="#D2BC98" />
      <path d="M0 164H320M0 180H320" stroke="#C4AC84" strokeWidth="1" />
      <rect y="76" width="320" height="34" fill="#F4EFE6" />
      <path
        d="M0 93H320M40 76v34M80 76v34M120 76v34M160 76v34M200 76v34M240 76v34M280 76v34"
        stroke="#E2DACA"
        strokeWidth="1"
      />
      <rect x="150" y="18" width="84" height="52" rx="4" fill="#fff" />
      <rect x="155" y="23" width="74" height="42" rx="3" fill="#D9EAF6" />
      <path d="M192 23v42" stroke="#fff" strokeWidth="3" />
      <rect x="16" y="14" width="116" height="56" rx="4" fill="#fff" />
      <path d="M74 14v56" stroke="#E2DACA" strokeWidth="2" />
      <path d="M16 14h116v4H16z" fill="#E2DACA" />
      <rect x="66" y="40" width="3" height="12" rx="1" fill="#A58B76" />
      <rect x="79" y="40" width="3" height="12" rx="1" fill="#A58B76" />
      <rect x="0" y="106" width="320" height="8" fill="#CBBFA8" />
      <rect x="0" y="114" width="320" height="42" fill="#fff" />
      <path
        d="M80 114v42M160 114v42M240 114v42"
        stroke="#E2DACA"
        strokeWidth="2"
      />
      <rect x="36" y="124" width="14" height="3" rx="1" fill="#A58B76" />
      <rect x="116" y="124" width="14" height="3" rx="1" fill="#A58B76" />
      <rect x="196" y="124" width="14" height="3" rx="1" fill="#A58B76" />
      <rect x="276" y="124" width="14" height="3" rx="1" fill="#A58B76" />
      <path d="M262 0v26M292 0v18" stroke="#6B5A44" strokeWidth="2" />
      <path d="M248 26h28l-4 14h-20z" fill="#E7D7A8" />
      <path d="M280 18h24l-4 12h-16z" fill="#C86A44" />
      <rect x="206" y="86" width="22" height="18" rx="9" fill="#84B57A" />
      <rect x="214" y="100" width="6" height="8" fill="#6B5A44" />
    </svg>
  );
};
