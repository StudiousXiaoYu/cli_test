# 项目概述

本项目是一个基于网页的星球大战主题射击小游戏，玩家将操控X翼战机对抗帝国钛战机。

## 技术栈

- 前端: HTML5 Canvas + JavaScript ES6 + CSS3
- 游戏引擎: 原生Canvas API + RequestAnimationFrame
- 音效: Web Audio API
- 部署: EdgeOne Pages

## 开发规范

- 使用ES6模块化和面向对象编程
- 游戏对象采用类(class)封装
- 代码使用ESLint进行质量检查
- 资源文件统一放在/assets目录
- 变量命名采用驼峰式(camelCase)

## 项目结构

- /src - 游戏核心代码
- /src/entities - 游戏实体类(战机、子弹等)
- /src/systems - 游戏系统(碰撞检测、粒子效果等)
- /assets - 游戏资源(图片、音效)
- /styles - CSS样式文件

## 关键命令

- 启动开发: npm run dev
- 运行测试: npm test
- 构建项目: npm run build
- 部署游戏: npm run deploy
