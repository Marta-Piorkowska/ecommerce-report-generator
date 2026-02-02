const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const OrderItem = sequelize.define('OrderItem', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
   },
   order_id: {
      type: DataTypes.INTEGER,
      allowNull: false
   },
   product_id: {
      type: DataTypes.INTEGER,
      allowNull: false
   },
   item_name: {
      type: DataTypes.STRING,
      allowNull: false
   },
   quantity: {
      type: DataTypes.INTEGER,
      allowNull: false
   },
   price_at_purchase: {
      type: DataTypes.FLOAT,
      allowNull: false
   }
}, {
   tableName: 'OrderItems',
   timestamps: false
});

module.exports = OrderItem;
