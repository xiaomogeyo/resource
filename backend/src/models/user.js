const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')

const User = sequelize.define('user', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  avatar: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  role: {
    type: DataTypes.STRING(20),
    defaultValue: 'user'
  },
  level: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  last_login_time: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'user'
})

module.exports = User
