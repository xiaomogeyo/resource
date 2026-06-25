const { DataTypes } = require('sequelize')
const sequelize = require('./sequelize')

const Software = sequelize.define('software', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(200),
    allowNull: false,
    unique: true
  },
  version: {
    type: DataTypes.STRING(50),
    defaultValue: ''
  },
  size: {
    type: DataTypes.STRING(50),
    defaultValue: ''
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  features: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  screenshots: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  download_url: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  download_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  view_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  rating: {
    type: DataTypes.DECIMAL(2, 1),
    defaultValue: 0
  },
  rating_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  is_featured: {
    type: DataTypes.TINYINT,
    defaultValue: 0
  },
  seo_title: {
    type: DataTypes.STRING(200),
    defaultValue: ''
  },
  seo_keywords: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  seo_description: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'software',
  indexes: [
    { fields: ['category_id'] },
    { fields: ['status'] },
    { fields: ['is_featured'] },
    { fields: ['download_count'] },
    { fields: ['create_time'] }
  ]
})

module.exports = Software
