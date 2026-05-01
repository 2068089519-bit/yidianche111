let developmentConfig = {
  dbPath: 'mongodb://localhost:27017/yidianche'
}
module.exports = {
  ...require('./common'),
  ...developmentConfig
}