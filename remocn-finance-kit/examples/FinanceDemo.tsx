import React from 'react';
import { AbsoluteFill, Composition, registerRoot } from 'remotion';
import { CounterReveal } from '../components/remocn/counter-reveal';
import { AnimatedBarChart } from '../components/remocn/animated-bar-chart';
import { MarkerHighlight } from '../components/remocn/marker-highlight';

export const FinanceDemo: React.FC = () => (
  <AbsoluteFill style={{ background: '#f8fafc', padding: 96 }}>
    <MarkerHighlight text="营收同比增长 18.6%" highlight="18.6%" />
    <div style={{ marginTop: 48 }}>
      <CounterReveal value={128.46} decimals={2} prefix="¥" suffix=" 亿" />
    </div>
    <div style={{ marginTop: 48 }}>
      <AnimatedBarChart data={[{ label: 'Q1', value: 32 }, { label: 'Q2', value: 41 }, { label: 'Q3', value: 38 }, { label: 'Q4', value: 52 }]} />
    </div>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition id="FinanceDemo" component={FinanceDemo} durationInFrames={360} fps={30} width={1920} height={1080} />
);

registerRoot(RemotionRoot);
