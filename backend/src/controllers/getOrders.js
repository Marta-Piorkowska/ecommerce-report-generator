const { Op } = require('sequelize');
const { Order, OrderItem } = require('../models');

const getOrders = async (filters = {}) => {
   const include = [];
   const { products, ...restFilters } = filters;
   const where = { ...restFilters };

   if (Array.isArray(products) && products.length > 0) {
      include.push({
         model: OrderItem,
         where: { product_id: { [Op.in]: products } },
         required: true,
      });
   } else {
      include.push({ model: OrderItem });
   }

   return await Order.findAll({ where, include });
};

module.exports = getOrders;
