import type { Pattern } from "@shared";

// A pattern as stored in the database. The API adds id from _id.
export type PatternData = Omit<Pattern, "id">;
