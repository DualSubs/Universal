# Universal 参数构建与迁移指南

使用 Node.js 24 和 `npm ci` 安装锁定的 [`@nsnanocat/arguments-builder` 2.0.1](https://github.com/NSNanoCat/engineering-solutions/tree/2157957/packages/arguments-builder)。生成 Egern 时需提供 Puppeteer 可用的 Chrome。

`arguments-builder.full.config.ts` 只提供共享字段。正式版和开发版分别在空目录构建，均生成 `dist/DualSubs.Universal.PreferencePanes.json`。正式版随 Release 发布并另输出 `dist/boxjs.settings.json`，开发版通过 Gist 提供面板。开发版模块标题保留 β，面板名称不加后缀。

每个产品在渠道配置中使用一份有序的 `args`。同一键的文案、候选值或控件有差异时，在数组中分别声明，用 `exclude` 互斥，确保每个输出只保留一项。

正式版生成 5 份面板，开发版增加外部源 API 面板。翻译器和外部源共用 `@DualSubs.API.Settings`，各自的 `resetPaths` 限定重置范围。Universal 继续使用 `@DualSubs.Composite.Caches`。

| 命令 | 用途 |
| --- | --- |
| `npm run build:args` | 使用 `arguments-builder.release.config.ts` 构建正式版参数产物 |
| `npm run build:dev-args` | 使用 `arguments-builder.dev.config.ts` 构建开发版参数产物 |
| `npm run dts` | 根据开发版配置更新业务类型 |

仅构建面板时执行 `npx arguments-builder preferences -c arguments-builder.dev.config.ts`。将文件名中的 `dev` 换为 `release` 即可生成正式面板。此命令只写入 `output.preferencePanes` 指定的文件。

## 构建变更记录

### [Unreleased]

#### Changed

- 将 `@nsnanocat/arguments-builder` 从 `1.8.7` 直接升级到 `2.0.1` 并锁定版本。各命令通过 `-c` 显式指定配置。BoxJs 输出改用 `output.boxjs`。
- 模块和面板由同一渠道配置生成，移除独立的面板配置与后处理。

[Unreleased]: https://github.com/DualSubs/Universal/compare/11690a8ecc3254c7ccc425eea81cf0c8f41f3ed6...dev
