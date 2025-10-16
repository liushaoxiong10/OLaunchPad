# Launchpad Pro - 现代化 macOS 启动台替代品

<div align="center">
  <img src="assets/icon_512x512.png" alt="Launchpad Pro 图标" width="128" height="128">
</div>

[English](README.md) | 中文

一个现代化、可定制的 macOS 启动台替代品，使用 Electron 和 React 构建。具有美观的界面、动画效果、搜索功能、分类过滤、可定制主题和自定义应用图标。

## 功能特性

### 🎨 **现代化界面**
- 美观的玻璃拟态设计，带有模糊效果
- 支持深色和浅色主题
- 流畅的动画和过渡效果
- 响应式设计，适配所有屏幕尺寸

### 🔍 **智能搜索**
- 基于 Fuse.js 的模糊搜索
- 按应用名称或分类搜索
- 实时过滤，即时响应
- 自动聚焦搜索栏，快速访问

### 📂 **分类组织**
- 自动应用分类
- 通过美观图标按分类过滤应用
- 可定制分类显示

### ⚙️ **自定义选项**
- 多种网格尺寸（小、中、大）
- 主题切换（深色/浅色）
- 开启/关闭动画
- 显示/隐藏分类过滤器
- 设置在会话间持久保存

### ⌨️ **键盘快捷键**
- `F4` - 切换启动台可见性
- `Escape` - 关闭启动台或设置
- `Enter/Space` - 启动选中的应用
- 自动聚焦搜索，可立即输入

### 🚀 **性能**
- 快速应用检测和加载
- 使用 React 和 Framer Motion 高效渲染
- 最小内存占用
- 原生 macOS 集成
- 自定义应用图标和品牌化

### 🎯 **自定义图标设计**
- 彩色 3x3 网格图标，代表应用组织功能
- 现代扁平设计，色彩鲜艳
- 支持所有屏幕密度的高分辨率显示
- 在 Dock 中脱颖而出的专业品牌形象

## 安装

### 前置要求
- Node.js 16 或更高版本
- npm 或 yarn
- macOS 10.14 或更高版本

### 快速开始

1. **克隆仓库**
   ```bash
   git clone <repository-url>
   cd launchpad
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **开发模式**
   ```bash
   npm run dev
   ```
   这将同时启动 React 开发服务器和 Electron 应用。

4. **生产构建**
   ```bash
   npm run dist
   ```
   这将在 `dist` 文件夹中创建可分发的 DMG 文件。

5. **开发构建**
   ```bash
   npm run build
   ```
   这将为生产构建 React 应用，但不进行打包。

## 使用方法

### 首次启动
1. 启动应用
2. 按 `F4` 打开启动台
3. 开始输入以搜索应用
4. 点击设置图标（⚙️）进行自定义

### 导航
- **搜索**：输入以即时过滤应用
- **分类**：点击分类按钮进行过滤
- **启动应用**：点击任意应用图标启动
- **设置**：点击齿轮图标进行自定义

### 键盘导航
- 使用 `Tab` 在元素间导航
- `Enter` 或 `Space` 激活按钮/应用
- `Escape` 关闭对话框或应用

## 自定义

### 主题
- **深色主题**：现代深色界面，蓝色强调色
- **浅色主题**：简洁浅色界面

### 网格尺寸
- **小**：紧凑的 60px 图标，适合多应用显示
- **中**：平衡的 80px 图标（默认）
- **大**：宽敞的 100px 图标，更好的可见性

### 分类
应用自动分类为：
- 开发工具（Xcode、VS Code、终端）
- 图形设计（Photoshop、Sketch、GIMP）
- 生产力工具（Office 应用、备忘录、Notion）
- 娱乐（Spotify、Netflix、游戏）
- 实用工具（系统工具、活动监视器）
- 通讯（Slack、Discord、邮件）
- 更多...

## 开发

### 项目结构
```
launchpad/
├── assets/
│   ├── icon.icns          # 应用图标（ICNS 格式）
│   ├── icon.iconset/      # 图标源文件
│   └── icon_512x512.png   # 源图标图像
├── build/                 # React 构建输出
├── dist/                  # Electron 分发文件
├── public/
│   ├── electron.js        # Electron 主进程
│   ├── preload.js         # Electron 预加载脚本
│   └── index.html         # HTML 模板
├── src/
│   ├── components/        # React 组件
│   │   ├── AppGrid.js     # 应用网格布局
│   │   ├── AppIcon.js     # 单个应用图标
│   │   ├── CategoryFilter.js # 分类过滤
│   │   ├── SearchBar.js   # 搜索功能
│   │   └── Settings.js    # 设置模态框
│   ├── App.js             # 主 React 组件
│   ├── App.css            # 主样式
│   └── index.js           # React 入口点
├── .gitignore             # Git 忽略规则
├── package.json           # 依赖和脚本
├── README.md              # 英文说明文件
└── README_CN.md           # 中文说明文件
```

### 可用脚本

- `npm start` - 在生产模式下运行 Electron 应用
- `npm run dev` - 带热重载的开发模式
- `npm run start-react` - 仅启动 React 开发服务器
- `npm run build` - 为生产构建 React 应用
- `npm run electron` - 使用构建的 React 应用启动 Electron
- `npm run dist` - 创建可分发的 DMG 包
- `npm run pack` - 打包应用但不创建安装程序

### 使用的技术

- **Electron** - 桌面应用框架
- **React** - UI 库
- **Framer Motion** - 动画库
- **Fuse.js** - 模糊搜索
- **Electron Store** - 设置持久化
- **Electron Builder** - 应用打包和分发

## 自定义图标

应用采用了专门设计的自定义图标，代表应用的核心功能——以网格布局组织应用程序。图标由彩色的 3x3 方块网格组成，色彩鲜艳，象征着启动台的有序组织特性。

<div align="center">
  <img src="assets/icon_512x512.png" alt="自定义图标设计" width="256" height="256">
  <p><em>代表应用组织功能的自定义 3x3 网格图标</em></p>
</div>

### 图标资源
- **矢量源文件**：`assets/icon_512x512.svg` - 可缩放矢量源文件
- **源图像**：`assets/icon_512x512.png` - 高分辨率栅格版本
- **图标集**：`assets/icon.iconset/` - 包含 macOS 所需的所有图标尺寸
- **ICNS 文件**：`assets/icon.icns` - 应用使用的最终图标文件

### 包含的图标尺寸
- 16x16、32x32、128x128、256x256、512x512 像素
- 高 DPI 屏幕的 Retina (@2x) 变体，确保清晰显示

### 自定义图标
要使用您自己的图标：

1. 用您的 512x512 PNG 图像替换 `assets/icon_512x512.png`
2. 重新生成图标集：
   ```bash
   # 创建图标集目录
   mkdir -p assets/icon.iconset
   
   # 生成所有必需的尺寸
   sips -z 16 16 assets/icon_512x512.png --out assets/icon.iconset/icon_16x16.png
   sips -z 32 32 assets/icon_512x512.png --out assets/icon.iconset/icon_16x16@2x.png
   sips -z 32 32 assets/icon_512x512.png --out assets/icon.iconset/icon_32x32.png
   sips -z 64 64 assets/icon_512x512.png --out assets/icon.iconset/icon_32x32@2x.png
   sips -z 128 128 assets/icon_512x512.png --out assets/icon.iconset/icon_128x128.png
   sips -z 256 256 assets/icon_512x512.png --out assets/icon.iconset/icon_128x128@2x.png
   sips -z 256 256 assets/icon_512x512.png --out assets/icon.iconset/icon_256x256.png
   sips -z 512 512 assets/icon_512x512.png --out assets/icon.iconset/icon_256x256@2x.png
   sips -z 512 512 assets/icon_512x512.png --out assets/icon.iconset/icon_512x512.png
   cp assets/icon_512x512.png assets/icon.iconset/icon_512x512@2x.png
   ```
3. 创建 ICNS 文件：
   ```bash
   iconutil -c icns assets/icon.iconset -o assets/icon.icns
   ```
4. 重新构建应用：
   ```bash
   npm run dist
   ```

## 配置

### 全局快捷键
默认情况下，`F4` 切换启动台。要更改此设置：

1. 编辑 `public/electron.js`
2. 找到 `globalShortcut.register('F4', toggleWindow)`
3. 将 `'F4'` 替换为您首选的快捷键

### 应用分类
要自定义应用分类：

1. 编辑 `public/electron.js` 中的 `categorizeApp` 函数
2. 添加或修改分类映射
3. 在 `src/components/CategoryFilter.js` 中更新分类图标

### 构建配置
应用使用 Electron Builder 进行打包。`package.json` 中的关键配置：

- **图标**：位于 `assets/icon.icns` 的自定义图标
- **应用 ID**：`com.launchpadpro.app`
- **目标**：适用于 Intel 和 Apple Silicon 的 macOS DMG
- **文件**：包含构建输出和 assets 目录

## 故障排除

### 常见问题

**应用不显示已安装的应用程序**
- 确保应用具有适当的权限
- 检查应用程序文件夹是否可访问
- 尝试以提升权限运行

**快捷键不工作**
- 检查是否有其他应用使用相同快捷键
- 尝试不同的按键组合
- 更改快捷键后重启应用

**性能问题**
- 在设置中禁用动画
- 减小网格尺寸
- 关闭其他资源密集型应用

### 调试模式
要启用调试模式：
1. 设置 `NODE_ENV=development`
2. 使用 `Cmd+Option+I` 打开开发者工具

## 贡献

1. Fork 仓库
2. 创建功能分支
3. 进行更改
4. 彻底测试
5. 提交拉取请求

## 许可证

MIT 许可证 - 详见 LICENSE 文件

## 致谢

- 灵感来自 macOS 启动台
- 使用现代 Web 技术构建
- 图标和设计灵感来自 macOS Big Sur/Monterey

---

**注意**：这是 macOS 启动台的替代品，不是对原版的修改。两者可以在您的系统上共存。