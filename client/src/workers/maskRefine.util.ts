// Pure maths for the segmentation worker: no imports, so nothing pulls UI code into it.

// Smaller = borders hug the photo's edges more tightly.
const EPS = 1e-3;
// Contrast after filtering, so borders end crisp instead of fading.
const SHARPEN = 2;

// Mean over a (2r+1)² window around each pixel; windows are cut at the borders.
// Two running-sum passes, so the cost does not depend on the radius.
const boxFilter = (
  src: Float32Array,
  width: number,
  height: number,
  radius: number,
) => {
  const temp = new Float32Array(src.length);
  const out = new Float32Array(src.length);
  for (let y = 0; y < height; y++) {
    const row = y * width;
    let sum = 0;
    for (let x = 0; x <= Math.min(radius, width - 1); x++) sum += src[row + x];
    for (let x = 0; x < width; x++) {
      const count =
        Math.min(width - 1, x + radius) - Math.max(0, x - radius) + 1;
      temp[row + x] = sum / count;
      if (x + radius + 1 < width) sum += src[row + x + radius + 1];
      if (x - radius >= 0) sum -= src[row + x - radius];
    }
  }
  for (let x = 0; x < width; x++) {
    let sum = 0;
    for (let y = 0; y <= Math.min(radius, height - 1); y++)
      sum += temp[y * width + x];
    for (let y = 0; y < height; y++) {
      const count =
        Math.min(height - 1, y + radius) - Math.max(0, y - radius) + 1;
      out[y * width + x] = sum / count;
      if (y + radius + 1 < height) sum += temp[(y + radius + 1) * width + x];
      if (y - radius >= 0) sum -= temp[(y - radius) * width + x];
    }
  }
  return out;
};

// Photo pixels (1, 3 or 4 channels, 0 to 255) as grey, 0 to 1.
export const getGuide = (
  data: ArrayLike<number>,
  channels: number,
  width: number,
  height: number,
) => {
  const guide = new Float32Array(width * height);
  for (let i = 0; i < guide.length; i++) {
    const offset = i * channels;
    guide[i] =
      channels < 3
        ? data[offset] / 255
        : (0.299 * data[offset] +
            0.587 * data[offset + 1] +
            0.114 * data[offset + 2]) /
          255;
  }
  return guide;
};

// Guided filter (He et al.): moves a rough 0 to 255 mask's borders onto the edges of the guide photo.
export const refineMask = (
  mask: ArrayLike<number>,
  guide: Float32Array,
  width: number,
  height: number,
) => {
  const size = width * height;
  const radius = Math.max(4, Math.round(Math.max(width, height) * 0.01));
  const p = new Float32Array(size);
  const ip = new Float32Array(size);
  const ii = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    p[i] = mask[i] / 255;
    ip[i] = guide[i] * p[i];
    ii[i] = guide[i] * guide[i];
  }
  const meanI = boxFilter(guide, width, height, radius);
  const meanP = boxFilter(p, width, height, radius);
  const corrIp = boxFilter(ip, width, height, radius);
  const corrII = boxFilter(ii, width, height, radius);

  const a = new Float32Array(size);
  const b = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    const variance = corrII[i] - meanI[i] * meanI[i];
    const covariance = corrIp[i] - meanI[i] * meanP[i];
    a[i] = covariance / (variance + EPS);
    b[i] = meanP[i] - a[i] * meanI[i];
  }
  const meanA = boxFilter(a, width, height, radius);
  const meanB = boxFilter(b, width, height, radius);

  const out = new Uint8ClampedArray(size);
  for (let i = 0; i < size; i++) {
    const q = meanA[i] * guide[i] + meanB[i];
    out[i] = ((q - 0.5) * SHARPEN + 0.5) * 255;
  }
  return out;
};
