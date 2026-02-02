module.exports = ({ Store, User, Order }) => {
   Store.hasMany(User, { foreignKey: 'store_id' });
   Store.hasMany(Order, { foreignKey: 'store_id' });
};
