## 剑网 3 DPS 配装计算器

剑网 3 在线 DPS 模拟与配装计算器，纯前端 SPA，DPS 计算完全在客户端执行。

### 技术栈

- React 18 + TypeScript
- Redux Toolkit（状态管理）
- Ant Design 5（UI 组件）
- Webpack 5（构建）
- React Router v6（路由）

### 快速启动

```bash
# 安装依赖（推荐 pnpm）
pnpm install

# 启动开发服务器
node scripts/start.js --stack-size=10000

# 访问开发页面
http://localhost:3000/
```

### 构建

```bash
# 生产构建（部署到根路径，如 Cloudflare Pages）
npm run build

# 本地构建（相对路径，可直接双击 index.html 使用）
npm run build:local

# 构建分析（生成 bundle 体积报告）
npm run build:analyzer
```

### Cloudflare Pages 部署

| 配置项       | 值              |
| ------------ | --------------- |
| 构建命令     | `npm run build` |
| 输出目录     | `build`         |
| Node.js 版本 | 20              |

`public/_redirects` 已内置 SPA 路由回退配置，无需额外设置。

### 项目结构

```
src/
├── @types/              # 类型定义
├── 页面/                # 路由页面（登录、计算器、加速计算）
├── 功能模块/            # 业务功能组件
│   ├── 基础设置/        # 配装器、增益面板、属性录入
│   ├── 计算结果/        # 秒伤统计、收益图表
│   ├── 系统工具/        # 右上角工具、右下角工具
│   └── 心法切换/        # 心法选择
├── 心法模块/            # 各心法数据
│   └── 心法/            # 20 个心法各自的奇穴、技能系数、计算循环
├── 计算模块/            # DPS 计算核心
│   ├── 郭氏计算/        # 郭氏伤害公式
│   ├── 非郭氏计算/      # 非郭氏伤害公式
│   └── 统一工具函数/    # 共用计算工具
├── 数据/                # 静态数据（装备、五彩石、附魔、阵眼、增益等）
├── 组件/                # 通用 UI 组件
├── 工具函数/            # 工具函数（help、cache、axios 等）
├── hooks/               # 自定义 Hooks
└── store/               # Redux Store
```