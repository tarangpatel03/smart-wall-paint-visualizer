// The canvas picture as an image file, to upload or download.
export const canvasToFile = (
  canvas: HTMLCanvasElement,
  name: string,
  type: "image/jpeg" | "image/png",
) =>
  new Promise<File>((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob
          ? resolve(new File([blob], name, { type: blob.type }))
          : reject(new Error("Couldn't read the picture")),
      type,
      // Used by JPG only.
      0.9,
    ),
  );

// Saves a file to the device under its own name.
export const downloadFile = (file: File) => {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  URL.revokeObjectURL(url);
};

// "Living Room", "Trial 1" becomes "living-room-trial-1". Letters of any language are kept.
export const toFileName = (...parts: string[]) =>
  parts
    .join(" ")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "") || "design";
