const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const User = sequelize.define('User', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
   },
   userName: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
   },
   passwordHash: {
      type: DataTypes.STRING,
      allowNull: false
   },
   role: {
      type: DataTypes.ENUM('OWNER', 'ADMIN'),
      allowNull: false,
      defaultValue: 'OWNER'
   },
   store_id: {
      type: DataTypes.INTEGER,
      allowNull: true
   }
}, {
   tableName: 'users',
   timestamps: false
});

module.exports = User;
