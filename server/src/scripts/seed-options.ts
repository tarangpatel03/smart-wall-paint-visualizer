import mongoose from "mongoose";

import { connectDb } from "../common/config/index.js";
import { countOptions, insertOptions } from "../features/options/index.js";
import { OPTION_SEED } from "./option-seed.data.js";

try {
  await connectDb();
  const existing = await countOptions();
  if (existing > 0) {
    console.log(`${existing} options already exist. Nothing changed.`);
  } else {
    const inserted = await insertOptions(OPTION_SEED);
    console.log(`${inserted.length} options inserted.`);
  }
} catch (err) {
  console.error("Seeding options failed:", err);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
