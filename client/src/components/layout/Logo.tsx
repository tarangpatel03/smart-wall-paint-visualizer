import { Link } from "react-router";

import { ROUTE_PATHS } from "@/constants";
import { useAppName } from "@/hooks";

export const Logo = () => {
  const appName = useAppName();

  return (
    <Link
      to={ROUTE_PATHS.landing}
      aria-label={appName ? `${appName}, home` : "Home"}
      className="inline-flex min-w-0 items-center gap-2.5 rounded-lg font-mono text-[22px] leading-none font-medium tracking-[-0.04em] text-ink lowercase focus-visible:shadow-ring focus-visible:outline-none"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block size-[30px] flex-none"
      >
        <rect
          x="6"
          y="6"
          width="17"
          height="17"
          rx="3"
          className="fill-brand-600"
        />
        <rect
          x="25"
          y="6"
          width="17"
          height="17"
          rx="3"
          className="fill-brand-300"
        />
        <rect
          x="6"
          y="25"
          width="17"
          height="17"
          rx="3"
          strokeWidth="1"
          className="fill-brand-100 stroke-brand-200"
        />
        <circle cx="33.5" cy="33.5" r="8.5" className="fill-clay-500" />
      </svg>
      <span className="max-w-28 truncate leading-normal sm:max-w-44">
        {appName}
      </span>
    </Link>
  );
};
