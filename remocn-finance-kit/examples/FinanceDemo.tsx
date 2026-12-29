import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { StaggeredFadeUp } from "./components/remocn/staggered-fade-up";
import { RollingNumber } from "./components/remocn/rolling-number";
import { AnimatedBarChart } from "./components/remocn/animated-bar-chart";
import { AnimatedLineChart } from "./components/remocn/animated-line-chart";
import { ShareDonut } from "./components/remocn/share-donut";
import { MarkerHighlight } from "./components/remocn/marker-highlight";

const bg = "#0B0F1A";
const fg = "#F5F7FB";
const muted = "#9AA4B8";

const FinanceDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: bg, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ position: "absolute", left: 90, top: 72, color: muted, fontSize: 28 }}>
        财报数据演示
      </div>

      <div style={{ position: "absolute", left: 90, top: 130, width: 1500, height: 130 }}>
        <StaggeredFadeUp
          text="营收增长 28.6%"
          fontSize={72}
          color={fg}
          fontWeight={700}
        />
      </div>

      <div style={{ position: "absolute", left: 90, top: 310, width: 520, height: 180 }}>
        <RollingNumber from={0} to={1286} fontSize={112} color="#6EE7FF" />
      </div>

      <div style={{ position: "absolute", left: 90, top: 560, width: 760, height: 500 }}>
        <AnimatedBarChart
          data={[32, 48, 41, 66, 58, 82]}
          labels={["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"]}
          width={760}
          height={500}
          barColor="#38BDF8"
        />
      </div>

      <div style={{ position: "absolute", right: 90, top: 560, width: 760, height: 500 }}>
        <AnimatedLineChart
          data={[12, 19, 16, 25, 22, 31, 28, 38]}
          width={760}
          height={500}
          strokeColor="#F59E0B"
        />
      </div>

      <div style={{ position: "absolute", left: 90, bottom: 90, width: 760, height: 420 }}>
        <ShareDonut
          segments={[
            { label: "主业", value: 58 },
            { label: "新业务", value: 24 },
            { label: "其他", value: 18 },
          ]}
          highlight={0}
          theme="dark"
          scale={0.82}
        />
      </div>

      <div style={{ position: "absolute", right: 110, bottom: 170, width: 720, height: 120 }}>
        <MarkerHighlight
          before="关键指标："
          highlight="经营性现金流"
          after="明显改善"
          fontSize={54}
          markerColor="rgba(56,189,248,0.35)"
          baseColor={fg}
          highlightedTextColor="#FFFFFF"
        />
      </div>
    </AbsoluteFill>
  );
};

export const RemocnFinanceDemo: React.FC = () => (
  <Composition
    id="RemocnFinanceDemo"
    component={FinanceDemo}
    durationInFrames={360}
    fps={30}
    width={1920}
    height={1080}
  />
);

registerRoot(() => <RemocnFinanceDemo />);
