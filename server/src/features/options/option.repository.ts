import type { OptionType } from "@shared";

import { OptionModel } from "./option.model.js";
import type { OptionData } from "./option.type.js";

export const countOptions = () => OptionModel.countDocuments().exec();

// In the order they were added.
export const findAllOptions = () => OptionModel.find().sort({ _id: 1 }).exec();

export const findOptionById = (id: string) => OptionModel.findById(id).exec();

export const optionExists = async (type: OptionType, name: string) =>
  (await OptionModel.exists({ type, name }).exec()) !== null;

export const insertOptions = (data: OptionData[]) =>
  OptionModel.insertMany(data);

export const insertOption = (data: OptionData) => OptionModel.create(data);

export const updateOptionById = (id: string, changes: Partial<OptionData>) =>
  OptionModel.findByIdAndUpdate(id, changes, {
    returnDocument: "after",
  }).exec();

export const deleteOptionById = (id: string) =>
  OptionModel.findByIdAndDelete(id).exec();
