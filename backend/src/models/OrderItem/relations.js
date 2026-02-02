module.exports = ({ OrderItem, Order, Product }) => {
   OrderItem.belongsTo(Order, { foreignKey: 'order_id' });
   OrderItem.belongsTo(Product, { foreignKey: 'product_id' });
};
