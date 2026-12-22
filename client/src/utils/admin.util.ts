export const CHART_VIEW_SIZE = 100;

// Turns values into line and area paths on a 100 x 100 box (top is the max value).
export const buildLineChartPaths = (values: number[], max: number) => {
  const step = CHART_VIEW_SIZE / (values.length - 1);
  const points = values.map((value, index) => ({
    x: index * step,
    y: CHART_VIEW_SIZE - (value / max) * CHART_VIEW_SIZE,
  }));
  const line = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`,
    )
    .join(" ");
  const area = `${line} L${CHART_VIEW_SIZE} ${CHART_VIEW_SIZE} L0 ${CHART_VIEW_SIZE} Z`;
  const last = points[points.length - 1];

  return { line, area, points, lastPoint: last };
};

// Short date labels like "Dec 9", stepping from a start date.
export const buildDateLabels = (start: Date, count: number, stepDays: number) =>
  Array.from({ length: count }, (_, index) =>
    new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + index * stepDays,
    ).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  );

// Bar height as a percentage of the chart height.
export const getBarHeightPercent = (value: number, max: number) =>
  Math.round((value / max) * 100);
