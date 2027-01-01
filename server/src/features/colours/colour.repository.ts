import { ColourModel } from "./colour.model.js";
import type { ColourData } from "./colour.type.js";

export const countColours = () => ColourModel.countDocuments().exec();

export const findAllColours = () => ColourModel.find().sort({ name: 1 }).exec();

// Active colours, plus the given ones whatever their status.
export const findActiveColoursOr = (ids: string[]) =>
  ColourModel.find({ $or: [{ status: "Active" }, { _id: { $in: ids } }] })
    .sort({ name: 1 })
    .exec();

export const activeColourExists = async (id: string) =>
  (await ColourModel.exists({ _id: id, status: "Active" }).exec()) !== null;

export const insertColours = (data: ColourData[]) =>
  ColourModel.insertMany(data);

export const insertColour = (data: ColourData) => ColourModel.create(data);

export const updateColourById = (id: string, changes: Partial<ColourData>) =>
  ColourModel.findByIdAndUpdate(id, changes, {
    returnDocument: "after",
  }).exec();

type ListedColourField = "brand" | "family" | "categories";

export const countColoursWith = (field: ListedColourField, name: string) =>
  ColourModel.countDocuments({ [field]: name }).exec();

export const renameColourValue = (
  field: ListedColourField,
  from: string,
  to: string,
) =>
  ColourModel.updateMany(
    { [field]: from },
    // categories is an array: change only the matching entry.
    { $set: { [field === "categories" ? "categories.$" : field]: to } },
  ).exec();

export const deleteColourById = (id: string) =>
  ColourModel.findByIdAndDelete(id).exec();
