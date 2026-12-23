// One detected class of the photo (ADE20K label such as "wall"), with its mask at the photo's size.
export interface Segment {
  label: string;
  width: number;
  height: number;
  // 0 to 255 per pixel; 255 = this class.
  mask: Uint8ClampedArray;
}

export interface SegmentRequest {
  id: number;
  imageUrl: string;
}

export type SegmentResponse =
  | { id: number; type: "progress"; progress: number }
  | { id: number; type: "done"; segments: Segment[] }
  | { id: number; type: "error"; message: string };
