const cloud = require('@cloudbase/node-sdk')

let dbInstance = null

function getDb() {
  if (!dbInstance) {
    const app = cloud.init({
      env: cloud.SYMBOL_CURRENT_ENV
    })
    dbInstance = app.database()
  }
  return dbInstance
}

module.exports = {
  getDb,
  _: () => getDb().command
}
