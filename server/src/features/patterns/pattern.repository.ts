import { PatternModel } from "./pattern.model.js";
import type { PatternData } from "./pattern.type.js";

export const countPatterns = () => PatternModel.countDocuments().exec();

export const insertPatterns = (data: PatternData[]) =>
  PatternModel.insertMany(data);
