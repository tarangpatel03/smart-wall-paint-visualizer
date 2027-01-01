import { PatternModel } from "./pattern.model.js";
import type { PatternData } from "./pattern.type.js";

export const countPatterns = () => PatternModel.countDocuments().exec();

// Active patterns, plus the given ones whatever their status.
export const findActivePatternsOr = (ids: string[]) =>
  PatternModel.find({ $or: [{ status: "Active" }, { _id: { $in: ids } }] })
    .sort({ name: 1 })
    .exec();

export const activePatternExists = async (id: string) =>
  (await PatternModel.exists({ _id: id, status: "Active" }).exec()) !== null;

export const insertPatterns = (data: PatternData[]) =>
  PatternModel.insertMany(data);

export const findAllPatterns = () =>
  PatternModel.find().sort({ name: 1 }).exec();

export const findPatternById = (id: string) => PatternModel.findById(id).exec();

export const insertPattern = (data: PatternData) => PatternModel.create(data);

export const updatePatternById = (id: string, changes: Partial<PatternData>) =>
  PatternModel.findByIdAndUpdate(id, changes, {
    returnDocument: "after",
  }).exec();

export const countPatternsWithStyle = (style: string) =>
  PatternModel.countDocuments({ style }).exec();

export const renamePatternStyle = (from: string, to: string) =>
  PatternModel.updateMany({ style: from }, { style: to }).exec();

export const deletePatternById = (id: string) =>
  PatternModel.findByIdAndDelete(id).exec();
