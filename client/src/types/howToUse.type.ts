import type { TagFamily } from "./tag.type";

export type HowToStepId = "upload" | "select" | "colour" | "save";

export interface HowToStep {
  id: HowToStepId;
  label: string;
  title: string;
  description: string;
  family: TagFamily;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface JumpLink {
  label: string;
  targetId: string;
  family: TagFamily;
}
