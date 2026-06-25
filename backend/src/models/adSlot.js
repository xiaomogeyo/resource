const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')

const AdSlot = sequelize.define('ad_slot', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  position: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  ad_code: {
    type: DataTypes.TEXT
  },
  sort: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'ad_slot'
})

module.exports = AdSlot
