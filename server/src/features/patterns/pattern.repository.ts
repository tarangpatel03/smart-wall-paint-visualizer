import { PatternModel } from "./pattern.model.js";
import type { PatternData } from "./pattern.type.js";

export const countPatterns = () => PatternModel.countDocuments().exec();

// Active patterns, plus the given ones whatever their status.
export const findActivePatternsOr = (ids: string[]) =>
  PatternModel.find({ $or: [{ status: "Active" }, { _id: { $in: ids } }] })
    .sort({ name: 1 })
    .exec();

export const insertPatterns = (data: PatternData[]) =>
  PatternModel.insertMany(data);
