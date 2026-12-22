import { useId } from "react";

import type { RoomSceneProps } from "@/types";

export const BedroomScene = ({ wallColour, sheen = 0 }: RoomSceneProps) => {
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
      <rect y="138" width="320" height="62" fill="#D2BC98" />
      <path
        d="M0 152H320M0 168H320M0 184H320"
        stroke="#C4AC84"
        strokeWidth="1"
      />
      <rect y="132" width="320" height="8" fill="#FBF8F2" />
      <rect x="30" y="30" width="62" height="72" rx="5" fill="#fff" />
      <rect x="35" y="35" width="52" height="62" rx="3" fill="#D9EAF6" />
      <path d="M61 35v62M35 66h52" stroke="#fff" strokeWidth="3" />
      <ellipse cx="190" cy="176" rx="100" ry="12" fill="#EFE2CC" />
      <rect x="116" y="52" width="156" height="70" rx="12" fill="#A58B76" />
      <rect x="108" y="98" width="172" height="42" rx="12" fill="#fff" />
      <rect x="108" y="114" width="172" height="28" rx="10" fill="#C9D5E3" />
      <rect
        x="108"
        y="114"
        width="172"
        height="8"
        rx="4"
        fill="#fff"
        opacity=".35"
      />
      <rect x="128" y="86" width="56" height="24" rx="11" fill="#F6F2EA" />
      <rect x="204" y="86" width="56" height="24" rx="11" fill="#F6F2EA" />
      <rect x="112" y="142" width="8" height="10" rx="2" fill="#6B5A44" />
      <rect x="268" y="142" width="8" height="10" rx="2" fill="#6B5A44" />
      <rect x="150" y="22" width="90" height="22" rx="3" fill="#fff" />
      <rect x="154" y="26" width="82" height="14" rx="2" fill="#F4E6CF" />
      <path d="M154 40l22-10 18 6 16-8 26 12z" fill="#E9A07C" opacity=".8" />
      <rect x="288" y="104" width="28" height="36" rx="3" fill="#B89A7A" />
      <path d="M296 104l4-16h8l4 16z" fill="#F6E9BE" />
      <path d="M302 104v4" stroke="#6B5A44" strokeWidth="2" />
    </svg>
  );
};
