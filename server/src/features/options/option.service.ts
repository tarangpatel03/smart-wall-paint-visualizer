import type { ListOption, OptionType } from "@shared";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import { countColoursWith, renameColourValue } from "../colours/index.js";
import {
  countPatternsWithStyle,
  renamePatternStyle,
} from "../patterns/index.js";
import {
  deleteOptionById,
  findAllOptions,
  findOptionById,
  insertOption,
  optionExists,
  updateOptionById,
} from "./option.repository.js";
import type { OptionData } from "./option.type.js";
import type { SaveOptionDto } from "./dto/index.js";

const OPTION_LABELS: Record<OptionType, string> = {
  brand: "brand",
  family: "colour family",
  category: "category tag",
  style: "pattern style",
};

// Where each list's names are stored.
const OPTION_USAGE: Record<
  OptionType,
  {
    items: string;
    count: (name: string) => Promise<number>;
    rename: (from: string, to: string) => Promise<unknown>;
  }
> = {
  brand: {
    items: "colours",
    count: (name) => countColoursWith("brand", name),
    rename: (from, to) => renameColourValue("brand", from, to),
  },
  family: {
    items: "colours",
    count: (name) => countColoursWith("family", name),
    rename: (from, to) => renameColourValue("family", from, to),
  },
  category: {
    items: "colours",
    count: (name) => countColoursWith("categories", name),
    rename: (from, to) => renameColourValue("categories", from, to),
  },
  style: {
    items: "patterns",
    count: countPatternsWithStyle,
    rename: renamePatternStyle,
  },
};

const toOption = (option: HydratedDocument<OptionData>): ListOption => ({
  id: option.id,
  type: option.type,
  name: option.name,
  dotHex: option.dotHex,
});

const requireOption = (option: HydratedDocument<OptionData> | null) => {
  if (!option) throw new HttpError(404, "Option not found");
  return option;
};

// The unique index on type and name is the only one an option can break.
const rejectTakenName = (error: unknown): never => {
  if (error instanceof Error && "code" in error && error.code === 11000) {
    throw new HttpError(409, "This name is already in the list");
  }
  throw error;
};

// Refuses a colour or pattern value that is not in its list.
export const requireOptions = async (
  values: { type: OptionType; name: string }[],
) => {
  for (const { type, name } of values) {
    if (!(await optionExists(type, name))) {
      throw new HttpError(400, `Unknown ${OPTION_LABELS[type]}: ${name}`);
    }
  }
};

export const listOptions = async () => (await findAllOptions()).map(toOption);

export const createOption = async (dto: SaveOptionDto) =>
  toOption(await insertOption(dto).catch(rejectTakenName));

export const updateOption = async (id: string, dto: SaveOptionDto) => {
  const current = requireOption(await findOptionById(id));
  if (dto.type !== current.type) {
    throw new HttpError(400, "The list of an option cannot change");
  }
  const updated = requireOption(
    await updateOptionById(id, dto).catch(rejectTakenName),
  );
  if (updated.name !== current.name) {
    await OPTION_USAGE[current.type].rename(current.name, updated.name);
  }
  return toOption(updated);
};

export const removeOption = async (id: string) => {
  const current = requireOption(await findOptionById(id));
  const { items, count } = OPTION_USAGE[current.type];
  const used = await count(current.name);
  if (used > 0) {
    throw new HttpError(
      409,
      `Still used by ${used} ${items}. Move them to another first.`,
    );
  }
  await deleteOptionById(id);
};
