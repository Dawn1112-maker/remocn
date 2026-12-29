import { defineTimeline } from "@/lib/remocn/timeline";

export type AnimatedLineChartElementId = "draw";

const DRAW_SHARE = 0.85;

export const animatedLineChartTimeline = defineTimeline<
  AnimatedLineChartElementId,
  object
>((_, { length }) => [
  {
    id: "draw",
    lane: "Line",
    label: "Line draws",
    start: 0,
    length: Math.round(length * DRAW_SHARE),
  },
]);
