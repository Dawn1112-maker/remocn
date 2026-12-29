import { defineTimeline } from "@/lib/remocn/timeline";

export type AnimatedBarChartElementId = `bar:${number}`;

export interface AnimatedBarChartTimingProps {
  data?: number[];
  labels?: string[];
  staggerFrames?: number;
}

export const DEFAULT_DATA = [35, 60, 45, 80, 55, 70, 90, 65];
const STAGGER_FRAMES = 6;
const RISE = 19;

export const animatedBarChartTimeline = defineTimeline<
  AnimatedBarChartElementId,
  AnimatedBarChartTimingProps
>(({ data = DEFAULT_DATA, labels, staggerFrames = STAGGER_FRAMES }) =>
  data.map((value, i) => ({
    id: `bar:${i}`,
    lane: "Bars",
    label: labels?.[i] ?? String(value),
    start: i * staggerFrames,
    length: RISE,
    follows: i > 0 ? `bar:${i - 1}` : undefined,
  })),
);
