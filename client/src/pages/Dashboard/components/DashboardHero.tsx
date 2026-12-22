import { ButtonLink, HighlightWord } from "@/components/ui";
import { Plus } from "lucide-react";
import { useAuth } from "@/api";
import { ROUTE_PATHS } from "@/constants";

export interface DashboardHeroProps {
  subline: string;
}

export const DashboardHero = ({ subline }: DashboardHeroProps) => {
  const firstName = useAuth().user?.name.split(" ")[0] ?? "";

  return (
    <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-h3 md:text-h2">
          Hello, <HighlightWord tone="butter">{firstName}</HighlightWord>
        </h1>
        <p className="text-body-lg text-ink-soft">{subline}</p>
      </div>
      <ButtonLink
        to={ROUTE_PATHS.upload}
        size="lg"
        className="self-start sm:self-auto"
      >
        <Plus className="stroke-[2.25]" />
        New project
      </ButtonLink>
    </section>
  );
};
