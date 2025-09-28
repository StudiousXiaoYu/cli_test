# Star Wars Shooter Game

一个基于网页的星球大战主题射击小游戏，使用HTML5 Canvas和JavaScript ES6开发。

## 功能特性

- 🚀 操控X翼战机对抗多种类型的帝国战机
- 🎯 多种武器系统：单发、三连发、激光束
- 💥 粒子爆炸效果和视觉特效
- 🎵 Web Audio API音效系统
- 📱 响应式设计，支持键盘控制
- 🏆 计分系统、生命值显示和波次系统
- ✨ 道具系统：快速射击、护盾、生命包、武器升级

## 技术栈

- **前端**: HTML5 Canvas + JavaScript ES6 + CSS3
- **游戏引擎**: 原生Canvas API + RequestAnimationFrame
- **音效**: Web Audio API
- **代码质量**: ESLint

## 项目结构

```
├── index.html              # 主HTML文件
├── package.json            # 项目配置
├── .eslintrc.js           # ESLint配置
├── src/                   # 游戏核心代码
│   ├── main.js            # 入口文件
│   ├── Game.js            # 游戏主类
│   ├── entities/          # 游戏实体类
│   │   ├── GameObject.js  # 基础游戏对象
│   │   ├── Player.js      # 玩家战机
│   │   ├── Enemy.js       # 敌方战机
│   │   └── Bullet.js      # 子弹
│   └── systems/           # 游戏系统
│       ├── CollisionSystem.js # 碰撞检测
│       ├── ParticleSystem.js  # 粒子效果
│       └── AudioSystem.js     # 音效系统
├── styles/                # CSS样式
│   └── main.css
└── assets/                # 游戏资源（预留）
```

## 安装和运行

1. 克隆项目到本地
2. 安装依赖：
   ```bash
   npm install
   ```

3. 启动开发服务器：
   ```bash
   npm run dev
   ```

4. 在浏览器中打开 `http://localhost:3000`

## 游戏控制

- **移动**: WASD 键或方向键
- **射击**: 空格键
- **目标**: 消灭敌方钛战机，避免被击中

## 开发命令

- `npm run dev` - 启动开发服务器
- `npm run lint` - 运行ESLint代码检查
- `npm test` - 运行测试（待实现）
- `npm run build` - 构建项目（待实现）
- `npm run deploy` - 部署游戏（待实现）

## 游戏特性

### 战斗系统
- 玩家控制绿色X翼战机
- 多种敌机类型：
  - 普通钛战机（灰色）
  - 快速战机（橙色，移动更快）
  - 重型战机（深灰色，需要多次击中）
  - Boss战机（紫色，血量显示，复杂移动模式）
- 双向射击系统（玩家和敌方都可射击）

### 道具系统
- **快速射击（R）**: 大幅提升射击速度
- **三连发（3）**: 同时发射三发子弹
- **激光束（L）**: 发射高伤害激光
- **能量护盾（S）**: 抵挡一次伤害
- **生命包（+）**: 恢复一点生命值

### 波次系统
- 每波敌机数量递增
- 随着等级提升解锁更强敌机
- 完成一波后有短暂休息时间

### 视觉效果
- 星空背景动画
- 爆炸粒子特效
- 科幻风格UI界面

### 音效系统
- 激光射击音效
- 爆炸音效
- 游戏结束音效

## 开发规范

- 使用ES6模块化和面向对象编程
- 游戏对象采用类(class)封装
- 变量命名采用驼峰式(camelCase)
- 代码通过ESLint质量检查

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

需要支持ES6模块和Web Audio API的现代浏览器。

## 许可证

MIT License