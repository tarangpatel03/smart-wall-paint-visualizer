import { Link } from "react-router";

import type { Colour } from "@shared";

import { ButtonLink, ColourBlock } from "@/components/ui";
import { ArrowRight } from "lucide-react";
import { ROUTE_PATHS } from "@/constants";

export interface FavouriteColoursProps {
  colours: Colour[];
}

export const FavouriteColours = ({ colours }: FavouriteColoursProps) => (
  <section className="flex flex-col gap-5">
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-h4">Favourite colours</h2>
      <Link
        to={ROUTE_PATHS.colourLibrary}
        className="flex h-11 items-center gap-1.5 text-body-sm font-bold whitespace-nowrap text-brand-700 hover:underline focus-visible:shadow-ring focus-visible:outline-none"
      >
        Open Colour Library
        <ArrowRight className="size-4" />
      </Link>
    </div>
    {colours.length === 0 ? (
      <div className="flex flex-col items-start gap-3">
        <p className="text-body-sm text-ink-soft">
          No favourite colours yet. Tap the heart on a colour in the Colour
          Library.
        </p>
        <ButtonLink to={ROUTE_PATHS.colourLibrary} variant="outline">
          Browse colours
        </ButtonLink>
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {colours.map((colour) => (
          <Link
            key={colour.id}
            to={ROUTE_PATHS.colourLibrary}
            aria-label={`${colour.name}, ${colour.code}`}
            className="flex flex-col overflow-hidden rounded-2xl bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:shadow-ring focus-visible:outline-none"
          >
            <ColourBlock
              hex={colour.hex}
              className="h-[84px] w-full rounded-none"
            />
            <span className="flex flex-col gap-px px-3 pt-2 pb-2.5">
              <span className="font-display text-body-sm leading-[18px]">
                {colour.name}
              </span>
              <span className="font-mono text-[11px] leading-[14px] text-ink-muted">
                {colour.code}
              </span>
            </span>
          </Link>
        ))}
      </div>
    )}
  </section>
);
