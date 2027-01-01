import mongoose from "mongoose";

import { connectDb } from "../common/config/index.js";
import { countPatterns, insertPatterns } from "../features/patterns/index.js";
import { PATTERN_SEED } from "./pattern-seed.data.js";

try {
  await connectDb();
  const existing = await countPatterns();
  if (existing > 0) {
    console.log(`${existing} patterns already exist. Nothing changed.`);
  } else {
    const inserted = await insertPatterns(PATTERN_SEED);
    console.log(`${inserted.length} patterns inserted.`);
  }
} catch (err) {
  console.error("Seeding patterns failed:", err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
