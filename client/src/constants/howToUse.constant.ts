import { Image as ImageIcon, Layers, Palette, Sun } from "lucide-react";
import { PolygonIcon } from "@/components/ui/icons";
import type { FaqEntry, HowToStep, IconItem, JumpLink } from "@/types";

export const HOW_TO_STEPS: HowToStep[] = [
  {
    id: "upload",
    label: "Step 1",
    title: "Upload a photo",
    description:
      "Add a clear photo of your room, taken in good light and facing the wall.",
    family: "sky",
  },
  {
    id: "select",
    label: "Step 2",
    title: "Select your walls",
    description:
      "Draw around each wall you want to paint. You can fix points or redraw any time.",
    family: "rose",
  },
  {
    id: "colour",
    label: "Step 3",
    title: "Pick colours",
    description:
      "Try colours, finishes and strength. Use the slider to compare before and after.",
    family: "butter",
  },
  {
    id: "save",
    label: "Step 4",
    title: "Save and download",
    description:
      "Save your design to come back later, or download an image to share.",
    family: "aqua",
  },
];

export const HOW_TO_TIPS: IconItem[] = [
  {
    title: "Use good lighting",
    description:
      "Take photos in daylight, with the lights on and no strong shadows on the walls.",
    family: "butter",
    icon: Sun,
  },
  {
    title: "Shoot straight on",
    description:
      "Stand facing the wall and keep your phone level, so the walls stay square.",
    family: "sky",
    icon: ImageIcon,
  },
  {
    title: "Select walls carefully",
    description:
      "Zoom in and place points right on the corners and edges for a clean result.",
    family: "peach",
    icon: PolygonIcon,
  },
  {
    title: "Try more than one",
    description:
      "Compare two or three colours and finishes before you decide. Use trials to keep them side by side.",
    family: "aqua",
    icon: Palette,
  },
];

export const HOW_TO_FAQS: FaqEntry[] = [
  {
    id: "file",
    question: "Which photos can I upload?",
    answer:
      "The Upload page lists the file types and the largest size you can use. Photos taken in daylight, facing the wall, give the best results.",
  },
  {
    id: "look",
    question: "Why do colours look different from the real paint?",
    answer:
      "Lighting, your screen settings and wall texture all change how a colour appears. Treat the preview as a guide and test a sample on your wall first.",
  },
  {
    id: "edit",
    question: "Can I change my wall selection later?",
    answer:
      "Yes. Choose Edit walls from the colour step to go back, then redraw, rename or remove any wall.",
  },
  {
    id: "save",
    question: "How do I save and download my design?",
    answer:
      "Select Save to keep your design in your saved designs. Select Download image to get a picture of your preview.",
  },
  {
    id: "own",
    question: "Who owns my photos?",
    answer: "You do. Only upload photos you took or have permission to use.",
  },
];

export const HOW_TO_OPEN_FAQ_IDS = ["file"];

export const HOW_TO_JUMP_LINKS: JumpLink[] = [
  { label: "Steps", targetId: "steps", family: "sky" },
  { label: "Tips", targetId: "tips", family: "butter" },
  { label: "Questions", targetId: "faq", family: "aqua" },
  { label: "Disclaimer", targetId: "disclaimer", family: "rose" },
];

export const DISCLAIMER_POINTS: IconItem[] = [
  {
    title: "Lighting",
    description:
      "Daylight, bulbs and shadows change how a colour looks in your room.",
    family: "butter",
    icon: Sun,
  },
  {
    title: "Screen calibration",
    description:
      "Every screen shows colour a little differently, so phones and monitors rarely match.",
    family: "sky",
    icon: ImageIcon,
  },
  {
    title: "Wall texture",
    description:
      "Texture, old paint and finish change the result. The preview shows flat colour.",
    family: "oat",
    icon: Layers,
  },
];

export const PHOTO_OWNERSHIP_NOTE = {
  title: "Your photos",
  description:
    "Only upload photos you own or have permission to use. You keep ownership of your photos.",
};
