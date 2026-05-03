# 🌙 Luna — 月经周期追踪

> 一款简洁、美观、有人情味的月经周期记录应用

![Luna App Preview](./docs/preview.png)

---

## ✨ 特性

- **📅 日历视图** — 直观查看月经期、卵泡期、排卵期、黄体期
- **📝 记录表单** — 记录经血量、心情、身体症状和备注
- **📊 周期洞察** — 平均周期长度、经期时长、常见症状统计
- **🔮 智能预测** — 根据历史记录预测下次月经日期
- **🎨 温柔美学** — 暖色系设计，让记录成为自我照护的仪式
- **💾 本地存储** — 数据完全存储在设备本地，保护隐私
- **📱 全平台适配** — Web、iOS、Android 统一体验

---

## 🚀 快速开始

### 网页版

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

### Android (.apk)

```bash
# 1. 安装 Capacitor CLI
npm install -g @capacitor/cli

# 2. 构建 Web 资源
npm run build

# 3. 添加 Android 平台
npx cap add android

# 4. 同步资源
npx cap sync android

# 5. 在 Android Studio 中打开并构建 APK
npx cap open android
# 在 Android Studio: Build → Build Bundle(s) / APK(s) → Build APK(s)
```

### iOS

```bash
# 1. 构建 Web 资源
npm run build

# 2. 添加 iOS 平台（需要 macOS + Xcode）
npx cap add ios

# 3. 同步资源
npx cap sync ios

# 4. 在 Xcode 中打开
npx cap open ios
```

---

## 📁 项目结构

```
luna-app/
├── public/
│   └── moon.svg              # 应用图标
├── src/
│   ├── components/
│   │   ├── Calendar.jsx      # 日历主界面
│   │   ├── Calendar.module.css
│   │   ├── LogForm.jsx       # 记录表单（底部弹出）
│   │   ├── LogForm.module.css
│   │   ├── Stats.jsx         # 数据洞察界面
│   │   ├── Stats.module.css
│   │   ├── BottomNav.jsx     # 底部导航
│   │   └── BottomNav.module.css
│   ├── hooks/
│   │   └── useCycle.js       # 核心数据逻辑
│   ├── styles/
│   │   └── global.css        # 全局样式变量
│   ├── App.jsx               # 根组件
│   └── main.jsx              # 入口文件
├── index.html
├── vite.config.js
├── capacitor.config.ts       # 跨平台配置
└── package.json
```

---

## 🎨 设计理念

Luna 采用**暖米色 + 玫瑰色**的温柔色调，以衬线体 *Cormorant Garamond* 传递优雅感。

周期四个阶段用不同颜色区分：
| 阶段 | 颜色 | 含义 |
|------|------|------|
| 🩸 月经期 | 深玫瑰红 | 新的开始 |
| 🌱 卵泡期 | 暖橙色   | 生长萌发 |
| ✨ 排卵期 | 清绿色   | 活力高峰 |
| 🌙 黄体期 | 薰衣草紫 | 沉静内敛 |

---

## 🔒 隐私

所有数据**仅存储在本地设备** (`localStorage`)，不上传任何服务器，无需注册账号。

---

## 🛠 技术栈

- **React 18** — UI 框架
- **Vite** — 构建工具
- **date-fns** — 日期处理
- **CSS Modules** — 样式隔离
- **Capacitor** — 跨平台打包（iOS / Android）

---

## 🤝 贡献

欢迎 PR 和 Issue！如果你有关于功能或设计的想法，请随时提出。

---

<p align="center">
  Made with 💛 for every woman's wellbeing
</p>
