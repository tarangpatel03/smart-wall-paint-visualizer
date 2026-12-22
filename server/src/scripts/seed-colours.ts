import mongoose from "mongoose";

import { connectDb } from "../common/config/index.js";
import { countColours, insertColours } from "../features/colours/index.js";
import { COLOUR_SEED } from "./colour-seed.data.js";

try {
  await connectDb();
  const existing = await countColours();
  if (existing > 0) {
    console.log(`${existing} colours already exist. Nothing changed.`);
  } else {
    const inserted = await insertColours(COLOUR_SEED);
    console.log(`${inserted.length} colours inserted.`);
  }
} catch (err) {
  console.error("Seeding colours failed:", err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
