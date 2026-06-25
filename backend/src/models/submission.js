const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')

const Submission = sequelize.define('submission', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  software_name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  version: {
    type: DataTypes.STRING(50),
    defaultValue: ''
  },
  description: {
    type: DataTypes.TEXT
  },
  download_url: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  category_id: {
    type: DataTypes.INTEGER
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 0
  },
  review_remark: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  review_time: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'submission'
})

module.exports = Submission
