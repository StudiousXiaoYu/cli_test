# EdgeOne Pages 部署指南

## 项目概述
这是一个基于HTML5 Canvas的星球大战射击游戏，使用纯JavaScript开发。

## 部署步骤

### 1. 安装依赖
```bash
npm install
```

### 2. 本地测试
```bash
npm run dev
```
访问 http://localhost:3000 查看游戏

### 3. 构建项目
```bash
npm run build
```
这将创建 `dist` 目录，包含所有静态资源。

### 4. 部署到EdgeOne Pages

#### 方式一：通过EdgeOne控制台
1. 登录EdgeOne控制台
2. 选择"Pages"服务
3. 点击"新建项目"
4. 选择"上传文件"或"Git仓库"
5. 配置构建设置：
   - 构建命令：`npm run build`
   - 输出目录：`dist`
   - Node.js版本：16.x 或更高

#### 方式二：使用EdgeOne CLI
```bash
# 安装EdgeOne CLI
npm install -g @edgeone/cli

# 登录
edgeone login

# 部署
edgeone deploy
```

## 配置文件说明

### `.edgeonerc`
EdgeOne Pages的主要配置文件，包含：
- 项目类型：静态网站
- 构建命令和输出目录
- 路由配置（SPA支持）

### `edgeone.config.js`
详细的EdgeOne配置，包含：
- 缓存策略
- 安全头设置
- HTTPS配置

## 环境变量
项目使用以下环境变量：
- `NODE_ENV`: 设置为 "production" 用于生产环境

## 性能优化
- 启用HTTPS
- 配置适当的缓存策略
- 设置安全头
- 支持SPA路由

## 故障排除
1. 如果游戏无法加载，检查浏览器控制台错误
2. 确保所有静态资源路径正确
3. 验证Content-Security-Policy设置允许必要的脚本执行

## 技术栈
- HTML5 Canvas
- 原生JavaScript (ES6+)
- CSS3
- EdgeOne Pages (部署平台)