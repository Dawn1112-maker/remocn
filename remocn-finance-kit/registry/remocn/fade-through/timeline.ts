import { defineTimeline } from "@/lib/remocn/timeline";

export type FadeThroughElementId = "exit" | "enter";

export interface FadeThroughTimingProps {
  durationInFrames?: number;
}

const EXIT_SHARE = 0.38;
const ENTER_SHARE = 0.42;

export const fadeThroughTimeline = defineTimeline<
  FadeThroughElementId,
  FadeThroughTimingProps
>(({ durationInFrames = 120 }) => [
  {
    id: "exit",
    lane: "Out",
    label: "Old line out",
    start: 0,
    length: Math.round(durationInFrames * EXIT_SHARE),
  },
  {
    id: "enter",
    lane: "In",
    label: "New line in",
    start: Math.round(durationInFrames * EXIT_SHARE),
    length: Math.round(durationInFrames * ENTER_SHARE),
    follows: "exit",
  },
]);
