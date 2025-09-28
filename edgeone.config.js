module.exports = {
  // 项目名称
  name: 'star-wars-shooter-game',
  
  // 构建配置
  build: {
    // 构建命令
    command: 'npm run build',
    // 构建输出目录
    outputDir: 'dist',
    // 环境变量
    env: {
      NODE_ENV: 'production'
    }
  },

  // 静态资源配置
  static: {
    // 入口文件
    index: 'index.html',
    // 404页面
    errorPage: 'index.html',
    // 缓存配置
    cache: {
      // HTML文件缓存时间（秒）
      html: 3600,
      // 静态资源缓存时间（秒）
      assets: 86400
    }
  },

  // 域名配置
  domain: {
    // 是否启用HTTPS
    https: true,
    // 是否强制HTTPS重定向
    forceHttps: true
  },

  // 安全头配置
  headers: {
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'X-XSS-Protection': '1; mode=block',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;"
  }
};