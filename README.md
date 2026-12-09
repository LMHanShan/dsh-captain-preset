# dsh-captain-preset

DeepSeek Harness（DSH）独立预设插件包，提供「总控队长」（`id: captain`）Agent 预设。

## 结构
- `package.json`：通过 `dsh.bundle.patch` 声明补丁入口 `./cordis.patch.yml`
- `cordis.patch.yml`：注册 `preset-captain`，并从同目录读取 `agent.md`
- `agent.md`：总控队长人格与 Subagent Hub 流水线调度规则

## 依赖边界
- 模型路由与子代理角色由 `dsh-subagent-hub`（用户 profile 配置）提供，本插件不硬编码任何模型 ID 或供应商。

## 环境要求

- Node.js：`^22.19.0 || >=24.0.0`
- DSH：`>=0.2.2-rc.1 <0.3.0-0`
- 可选对等依赖（optional peerDependencies）：
  - `@deepseek-ai/dsh-base`
  - `dsh-subagent-hub >=0.14.0`

## 安装

在 DSH 插件管理页通过 GitHub spec 安装：

```text
github:LMHanShan/dsh-captain-preset#main
```

## 冲突警告（`preset-captain` 双注册）

- 本包以包内 `agent.md` 为权威定义，并通过 `cordis.patch.yml` 注册 `preset-captain`。
- 若此前在用户 profile 的 `cordis.patch.yml` 中手写过 `preset-captain` 条目，安装本插件后**必须删除 profile 中的手写条目**，避免双注册冲突。
- 若此前以本地 `file:` 方式安装过本插件，请先在 DSH 插件管理页卸载旧版再安装 GitHub 版。
