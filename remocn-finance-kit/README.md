# Remocn Finance Kit

面向财经短视频的精选 Remocn 动效组件库。组件源码来自 Remocn 官方仓库，按财报解说场景筛选，并补齐公共依赖。

## 目录

- `public/r/`：shadcn 风格单组件注册表。
- `registry/remocn/`：组件源码与 timeline 配置。
- `scripts/install.mjs`：本地复制安装脚本。
- `examples/FinanceDemo.tsx`：示例 Composition。
- `registry.json`：总注册表。

## 本地安装

在你的 Remotion 工程根目录执行：

```bash
node /path/to/remocn-finance-kit/scripts/install.mjs --target . --all
```

只安装指定组件：

```bash
node /path/to/remocn-finance-kit/scripts/install.mjs --target . --components rolling-number,animated-bar-chart,marker-highlight
```

Windows 可运行：

```bat
scripts\install.bat --target . --all
```

安装后组件位于 `components/remocn/<component>/`，公共模块位于 `lib/remocn/`。

## 依赖与别名

组件使用 `@/lib/remocn/frame-rate`、`@/lib/remocn/glide`、`@/lib/remocn/timeline`。请确认工程已配置 `@/` 指向项目根目录，并已安装 `remotion`。

## 组件清单

- 文字：`soft-blur-in`、`staggered-fade-up`、`line-by-line-slide`、`per-word-crossfade`、`spring-scale-in`、`marker-highlight`
- 数字：`rolling-number`、`counter-reveal`
- 图表：`animated-bar-chart`、`animated-line-chart`、`share-donut`、`shared-axis-y`
- 信息层：`live-ticker`、`fade-through`

## 发布为 shadcn Registry

将 `public/` 发布到静态托管地址，然后把 `components.json` 中的 registry URL 改为真实地址。之后可使用：

```bash
npx shadcn@latest add @remocn-finance-kit/rolling-number
```

当前占位地址为 `https://your-github-pages.example/remocn-finance-kit`，启用 GitHub Pages 或其他静态托管后需替换。

## 许可

本精选库沿用上游 MIT 许可，详见 `LICENSE` 与 `NOTICE.md`。Remotion 自身许可需按你的使用场景单独确认。
