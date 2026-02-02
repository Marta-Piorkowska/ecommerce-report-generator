module.exports = ({ Store, User, Order, OrderItem }) => {
   Order.belongsTo(User, { foreignKey: 'user_id' });
   Order.belongsTo(Store, { foreignKey: 'store_id' });
   Order.hasMany(OrderItem, { foreignKey: 'order_id' });
};
