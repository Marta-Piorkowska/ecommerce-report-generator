module.exports = ({ User, Order, Store }) => {
   User.belongsTo(Store, { foreignKey: 'store_id' });
   User.hasMany(Order, { foreignKey: 'user_id' });
};
