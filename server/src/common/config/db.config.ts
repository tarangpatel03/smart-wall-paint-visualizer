import mongoose from "mongoose";

import { env } from "./env.config.js";

export const connectDb = async () => {
  await mongoose.connect(env.MONGODB_URI);
  console.log("MongoDB connected");
};
