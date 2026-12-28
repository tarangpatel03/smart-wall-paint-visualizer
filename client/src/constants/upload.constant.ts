import type { ImageFileType } from "@shared";

import { LayersIcon, PolygonIcon } from "@/components/ui/icons";
import { Sun } from "lucide-react";
import type { IconItem, UploadErrorCopy, UploadErrorKind } from "@/types";

export const IMAGE_MIME_TYPES: Record<ImageFileType, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export const SAMPLE_ROOM_COLOUR = "#A9C7C0";

export const SAMPLE_ROOM_URL = "/sample-room.jpg";

export const SAMPLE_ROOM_FILE_NAME = "sample-living-room.jpg";

export const PROJECT_NAME_MAX_LENGTH = 60;

export const PROJECT_STEPS = ["Upload", "Select", "Paint", "Save"];

export const UPLOAD_ERRORS: Record<UploadErrorKind, UploadErrorCopy> = {
  type: {
    title: "That file type is not supported",
    getBody: ({ typesText }) =>
      `Please choose a ${typesText} photo. Other files cannot be used.`,
  },
  size: {
    title: "That photo is too big",
    getBody: ({ sizeLabel, maxUploadMb }) =>
      `Photos can be up to ${maxUploadMb} MB. This one is ${sizeLabel}. Try a smaller one.`,
  },
  fail: {
    title: "The upload did not finish",
    getBody: () =>
      "Check your connection and try again. Your photo was not saved.",
  },
};

export const PHOTO_TIPS: IconItem[] = [
  {
    title: "Clear and well lit",
    description: "Daylight works best. Turn on the lights if the room is dim.",
    family: "butter",
    icon: Sun,
  },
  {
    title: "Straight-on angle",
    description: "Stand facing the wall so lines look level, not slanted.",
    family: "sky",
    icon: PolygonIcon,
  },
  {
    title: "Whole wall visible",
    description: "Keep every wall you want to paint inside the frame.",
    family: "eucalyptus",
    icon: LayersIcon,
  },
];
