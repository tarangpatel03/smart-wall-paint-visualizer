import type { ListOption } from "@shared";

// A list entry as stored in the database. The API adds id from _id.
export type OptionData = Omit<ListOption, "id">;
