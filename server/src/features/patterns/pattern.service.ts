import type { Pattern } from "@shared";
import type { HydratedDocument } from "mongoose";

import { findOwnerTrials } from "../projects/index.js";
import { findActivePatternsOr } from "./pattern.repository.js";
import type { PatternData } from "./pattern.type.js";

const toPattern = (pattern: HydratedDocument<PatternData>): Pattern => ({
  id: pattern.id,
  name: pattern.name,
  description: pattern.description,
  kind: pattern.kind,
  style: pattern.style,
  imageUrl: pattern.imageUrl,
  status: pattern.status,
});

// Active patterns, plus hidden or draft ones the user's own designs still use.
export const listPatterns = async (userId: string) => {
  const trials = await findOwnerTrials(userId);
  const usedIds = trials.flatMap((trial) =>
    Object.values(trial.wallPatterns ?? {}).map((wall) => wall.patternId),
  );
  return (await findActivePatternsOr([...new Set(usedIds)])).map(toPattern);
};
