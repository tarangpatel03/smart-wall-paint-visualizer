import { ColourModel } from "./colour.model.js";
import type { ColourData } from "./colour.type.js";

export const countColours = () => ColourModel.countDocuments().exec();

export const insertColours = (data: ColourData[]) =>
  ColourModel.insertMany(data);
