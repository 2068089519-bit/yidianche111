const mongoose = require('mongoose');
let config = require('../config');

let connectionAttempts = 0;
const maxConnectionAttempts = 3;

module.exports = () => {
  mongoose.set('debug', true);
  
  const connectWithRetry = () => {
    console.log(`尝试连接到MongoDB (尝试 ${connectionAttempts + 1}/${maxConnectionAttempts})...`);
    
    mongoose.connect(config.dbPath, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      connectTimeoutMS: 5000,
      serverSelectionTimeoutMS: 5000
    }).catch(err => {
      console.log("MongoDB连接失败:", err.message);
      connectionAttempts++;
      
      if (connectionAttempts < maxConnectionAttempts) {
        console.log(`将在5秒后重试...`);
        setTimeout(connectWithRetry, 5000);
      } else {
        console.log("========================================");
        console.log("警告: 无法连接到MongoDB数据库");
        console.log("数据库地址:", config.dbPath);
        console.log("");
        console.log("前端静态页面仍然可以访问");
        console.log("但GraphQL API和用户认证功能将不可用");
        console.log("");
        console.log("如需完整功能，请:");
        console.log("1. 安装并启动MongoDB服务");
        console.log("2. 确保MongoDB运行在 localhost:27017");
        console.log("3. 或者修改 server/config/development.js 中的数据库地址");
        console.log("========================================");
      }
    });
  };
  
  mongoose.connection.on('disconnected', () => {
    console.log("MongoDB连接已断开");
    if (connectionAttempts < maxConnectionAttempts) {
      console.log("尝试重新连接...");
      connectWithRetry();
    }
  });
  
  mongoose.connection.on('error', (err) => {
    console.error("MongoDB连接错误:", err.message);
  });
  
  mongoose.connection.on('open', () => {
    console.log(`成功连接到MongoDB: ${config.dbPath}`);
    connectionAttemptAttemptAttempts = 0;
  });
  
  process.on('unhandledRejection', (reason, promise) => {
    if (reason && reason.name === 'MongoNetworkError') {
      console.log("捕获到MongoDB网络错误，应用将继续运行");
    }
  });
  
  connectWithRetry();
}