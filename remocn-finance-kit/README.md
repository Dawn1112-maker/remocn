# Remocn 财经视频常用组件库

这是从 [Remocn](https://github.com/Remocn/remocn) 官方仓库精选出来的 Remotion 动效组件库，面向财报解说、数据可视化、标题入场和转场。源码采用原项目 MIT 许可证，完整来源与提交信息见 `NOTICE.md`。

## 已包含组件

| 分类 | 组件 | 用途 |
|---|---|---|
| 标题文字 | `soft-blur-in` | 逐字模糊上浮，适合主标题 |
| 标题文字 | `staggered-fade-up` | 逐词淡入上移，适合结论句 |
| 标题文字 | `line-by-line-slide` | 多行逐行滑入/滑出 |
| 标题文字 | `per-word-crossfade` | 新旧句子逐词交叉淡入 |
| 标题文字 | `spring-scale-in` | 弹性缩放入场 |
| 重点标记 | `marker-highlight` | 关键词高亮笔扫过 |
| 数字 | `rolling-number` | 滚动数字 |
| 数字 | `counter-reveal` | 大字镂空数字揭示 |
| 图表 | `animated-bar-chart` | 柱状图逐根生长 |
| 图表 | `animated-line-chart` | 折线图描边生长 |
| 图表 | `share-donut` | 占比环形图 |
| 行情 | `live-ticker` | 数字滚动、交易流和定格 |
| 转场 | `fade-through` | 淡入淡出切换 |
| 转场 | `shared-axis-y` | 逐词硬切编辑式转场 |

公共依赖已自动纳入：`glide`、`frame-rate`、`timeline`。

## 方式一：本地脚本复制（推荐先用于太阳财报工程）

在你的 Remotion 项目根目录执行：

```bash
node /path/to/remocn-finance-kit/scripts/install.mjs --target . --all
```

只安装部分组件：

```bash
node /path/to/remocn-finance-kit/scripts/install.mjs --target . --components rolling-number,animated-bar-chart,marker-highlight
```

Windows 也可以：

```bat
scripts\install.bat --target . --all
```

脚本会：

1. 复制组件到 `components/remocn/<component>/`；
2. 复制公共模块到 `lib/remocn/`；
3. 合并 `components.json`；
4. 检查 `@/*` 路径别名；
5. 提示缺少的 npm 依赖。

安装后，组件内部使用：

```tsx
import { StaggeredFadeUp } from "@/components/remocn/staggered-fade-up";
```

因此你的 `tsconfig.json` 需要有：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

如果源码不在 `src` 下，把 `./src/*` 改成实际目录。

## 方式二：发布到 GitHub 后用 shadcn 安装

当前仓库已经生成：

- `registry.json`：shadcn 注册表索引；
- `public/r/<component>.json`：每个组件的完整 registry item，包含源码；
- `components.json`：可合并到项目的 registry 配置；
- `manifest.json`：精选清单、依赖闭包和安装目标。

先把仓库推送到 GitHub，再把 `public/` 发布到 GitHub Pages、Vercel、Netlify 或任意静态托管。假设地址是：

```text
https://your-name.github.io/remocn-finance-kit
```

在 Remotion 项目的 `components.json` 中配置：

```json
{
  "registries": {
    "remocn-finance-kit": {
      "url": "https://your-name.github.io/remocn-finance-kit"
    }
  }
}
```

然后执行：

```bash
npx shadcn@latest add @remocn-finance-kit/rolling-number
```

注意：`npx shadcn` 会按 registry item 中的 `target` 写入文件；本地目录本身不能直接作为远程 registry URL。若不发布静态地址，就使用方式一。

## 最小使用示例

复制 `examples/FinanceDemo.tsx` 到你的 Remotion 工程，并在 Root 中注册：

```tsx
import { Composition, registerRoot } from "remotion";
import { FinanceDemo } from "./FinanceDemo";

registerRoot(() => (
  <Composition
    id="FinanceDemo"
    component={FinanceDemo}
    durationInFrames={360}
    fps={30}
    width={1920}
    height={1080}
  />
));
```

组件默认按 30fps 时间轴设计。若工程是 60fps，`frame-rate` 会按秒换算；但 `Sequence` 仍要给足组件需要的帧数。

## 财报视频使用建议

- 标题：`soft-blur-in` 或 `staggered-fade-up`，一句最多突出一个核心结论。
- 关键数字：`rolling-number`，数字本身不要同时塞单位、百分比和解释文字。
- 同比/环比：`animated-bar-chart` 或 `animated-line-chart`。
- 业务结构：`share-donut`，分类建议不超过 5 项。
- 关键词：`marker-highlight`，只标“营收、现金流、毛利率”等一个重点。
- 段落切换：`fade-through` 更稳；`shared-axis-y` 更有剪辑感。
- 行情/交易流：`live-ticker` 视觉较重，建议只用于开场或关键数据，不要整期常驻。

## 重要说明

- 本库只复制了精选组件及其递归公共依赖，不包含官方网站、文档、示例工程和全部 788 个组件。
- 部分组件依赖 `@remotion/google-fonts`，安装后需要在项目中安装该包。
- 组件源码中的 `@/lib/remocn/...` 是项目内导入，不是 npm 包。
- 若后续升级官方组件，建议重新从官方仓库拉取并比对 diff，不要直接覆盖你已经定制过的版本。
- Remotion 本身的许可证和商业使用条款需要单独遵守；本仓库的 MIT 只覆盖从 Remocn 复制的源码。
