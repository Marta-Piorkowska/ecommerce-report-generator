const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Order = sequelize.define('Order', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
   },
   store_id: {
      type: DataTypes.INTEGER,
      allowNull: false
   },
   user_id: {
      type: DataTypes.INTEGER,
      allowNull: false
   },
   order_date: {
      type: DataTypes.DATE,
      allowNull: false
   },
   total_amount: {
      type: DataTypes.FLOAT,
      allowNull: false
   }
}, {
   tableName: 'orders',
   timestamps: false
});

module.exports = Order;
