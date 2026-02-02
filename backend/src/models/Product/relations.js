module.exports = ({ OrderItem, Product }) => {
   Product.hasMany(OrderItem, { foreignKey: 'product_id' });
};
