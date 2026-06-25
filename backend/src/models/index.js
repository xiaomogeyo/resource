const sequelize = require('./sequelize')

const User = require('./user')
const Category = require('./category')
const Software = require('./software')
const Comment = require('./comment')
const Submission = require('./submission')
const AdSlot = require('./adSlot')

Software.belongsTo(Category, { foreignKey: 'category_id', as: 'category' })
Category.hasMany(Software, { foreignKey: 'category_id', as: 'softwares' })

Comment.belongsTo(Software, { foreignKey: 'software_id', as: 'software' })
Software.hasMany(Comment, { foreignKey: 'software_id', as: 'comments' })

Comment.belongsTo(User, { foreignKey: 'user_id', as: 'user' })
User.hasMany(Comment, { foreignKey: 'user_id', as: 'comments' })

Submission.belongsTo(User, { foreignKey: 'user_id', as: 'user' })
User.hasMany(Submission, { foreignKey: 'user_id', as: 'submissions' })

module.exports = {
  sequelize,
  User,
  Category,
  Software,
  Comment,
  Submission,
  AdSlot
}
