import { ColourModel } from "./colour.model.js";
import type { ColourData } from "./colour.type.js";

export const countColours = () => ColourModel.countDocuments().exec();

export const findActiveColours = () =>
  ColourModel.find({ status: "Active" }).sort({ name: 1 }).exec();

export const activeColourExists = async (id: string) =>
  (await ColourModel.exists({ _id: id, status: "Active" }).exec()) !== null;

export const insertColours = (data: ColourData[]) =>
  ColourModel.insertMany(data);
