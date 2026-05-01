const Koa = require('koa');
const Router = require('koa-router');
const static = require('koa-static');
const bodyParser = require('koa-bodyparser');
const graphql = require('graphql-server-koa');
const fs = require('fs');
const path = require('path');
const _ = require('lodash');
let { graphqlKoa, graphiqlKoa } = graphql;
let app = new Koa();
let config = require('./config');

app.context.config = config;

app.use(bodyParser());

const router = new Router();

try {
  const schema = require('./schema');
  const mongodb = require('./mongodb');
  
  router.get('/graphiql', async (ctx, next) => {
    await graphiqlKoa({ endpointURL: '/graphql' })(ctx, next)
  });
  router.all('/graphql', async (ctx, next) => {
    console.log();
    await graphqlKoa({ schema: schema })(ctx, next);
    let { operationName } = ctx.request.body;
  });
  
  mongodb();
  console.log("MongoDB连接已初始化");
} catch (err) {
  console.log("警告: 无法初始化数据库连接，GraphQL API将不可用");
  console.log("错误详情:", err.message);
  console.log("前端静态页面仍然可以访问");
  
  router.get('/graphiql', async (ctx, next) => {
    ctx.body = "GraphQL API不可用，因为数据库连接失败";
  });
  router.all('/graphql', async (ctx, next) => {
    ctx.body = { error: "GraphQL API不可用，因为数据库连接失败" };
  });
}

app.use(static(path.join(__dirname, '../vue/dist')));
app.use(router.routes());
app.listen(config.port);
console.log("server is ready on port: ", config.port);
console.log("访问地址: http://127.0.0.1:" + config.port);
