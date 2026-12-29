# Remocn 财经视频常用组件库

这是从 [Remocn](https://github.com/Remocn/remocn) 官方仓库精选出来的 Remotion 动效组件库，面向财报解说、数据可视化、标题入场和转场。源码采用原项目 MIT 许可证，完整来源与提交信息见 `NOTICE.md`。

## 已包含组件

| 分类 | 组件 | 用途 |
|---|---|---|
| 标题文字 | `soft-blur-in` | 逐字模糊上浮，适合主标题 |
| 标题文字 | `staggered-fade-up` | 逐词淡入上移，适合结论句 |
| 标题文字 | `line-by-line-slide` | 逐行滑入，适合要点列表 |
| 标题文字 | `per-word-crossfade` | 逐词交叉淡入，适合口播关键词 |
| 标题文字 | `spring-scale-in` | 弹性缩放入场，适合数字或标签 |
| 标题文字 | `marker-highlight` | 高亮标记，适合核心结论 |
| 数字图表 | `rolling-number` | 数字滚动，适合营收、利润等指标 |
| 数字图表 | `counter-reveal` | 数字计数与装饰线入场 |
| 数字图表 | `animated-bar-chart` | 柱状图生长，适合同比、环比对比 |
| 数字图表 | `animated-line-chart` | 折线图绘制，适合趋势变化 |
| 数字图表 | `share-donut` | 环形占比图，适合结构拆分 |
| 数字图表 | `live-ticker` | 大屏数字跳动，适合实时数据感 |
| 转场 | `fade-through` | 淡入淡出转场 |
| 转场 | `shared-axis-y` | 共享纵轴的图表切换 |

公共依赖已递归补齐：`glide`、`frame-rate`、`timeline`。

## 目录结构

```text
remocn-finance-kit/
├── registry.json
├── components.json
├── manifest.json
├── public/r/
├── registry/remocn/
├── scripts/
├── examples/
├── LICENSE
└── NOTICE.md
```

## 本地安装

在你的 Remotion 项目根目录执行：

```bash
node /路径/remocn-finance-kit/scripts/install.mjs --target . --all
```

只安装指定组件：

```bash
node /路径/remocn-finance-kit/scripts/install.mjs \
  --target . \
  --components rolling-number,animated-bar-chart,marker-highlight
```

Windows 也可以：

```bat
scripts\install.bat --target . --all
```

安装脚本会：

1. 复制组件到 `components/remocn/<component>/`；
2. 复制公共模块到 `lib/remocn/`；
3. 递归安装 `registryDependencies`；
4. 合并 `components.json`；
5. 检查 `@/` 路径别名和缺失依赖。

## 使用示例

```tsx
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StaggeredFadeUp } from "@/components/remocn/staggered-fade-up";
import { RollingNumber } from "@/components/remocn/rolling-number";

export const FinanceScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#07111f" }}>
      <StaggeredFadeUp
        text="营收同比增长 28.6%"
        fontSize={72}
        color="#F5F7FB"
        fontWeight={700}
      />
      <RollingNumber
        from={0}
        to={1286}
        fontSize={112}
        color="#6EE7FF"
      />
    </AbsoluteFill>
  );
};
```

完整示例见 `examples/FinanceDemo.tsx`。

## 远程 shadcn 安装

如果要使用：

```bash
npx shadcn@latest add @remocn-finance-kit/rolling-number
```

需要把 `public/` 发布到可访问的静态地址，例如 GitHub Pages、Vercel 或 Netlify，然后修改 `components.json` 中的 registry URL：

```json
{
  "registries": {
    "remocn-finance-kit": {
      "url": "https://你的域名/remocn-finance-kit"
    }
  }
}
```

本仓库中的 `registry.json` 是索引；`public/r/<component>.json` 是单个组件的完整 registry item。

## 财经视频使用建议

- 一句口播最多突出一个核心数字，避免多个图表同时抢注意力。
- 数字滚动建议放在口播读到具体数值前 8-12 帧启动。
- 柱状图适合同比、环比；折线图适合趋势；环形图适合收入结构。
- `marker-highlight` 用于结论句，不要整段持续高亮。
- 组件默认按 30fps 时间轴设计；`frame-rate` 会处理当前 Composition 的 fps。
- 若 Composition 时长较短，需要同步缩短 `timing` 或调整组件 `duration`。

## 许可

组件源码遵循 Remocn 官方 MIT License。Remotion、`@remotion/google-fonts` 等依赖的许可以各自官方仓库为准。
