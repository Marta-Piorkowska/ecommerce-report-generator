const getOrders = require('../controllers/getOrders');
const { errorHandler } = require('../middleware/errorHandler');
const { Op } = require('sequelize');

const getOrdersService = async (req, res) => {
   try {
      const { rlsWhere } = req;
      const { amountRange, products, startDate, endDate } = req.body;

      const where = { ...rlsWhere };

      if (amountRange) {
         where.total_amount = {
            [Op.gte]: amountRange.min,
            [Op.lte]: amountRange.max
         };
      }

      if (startDate && endDate) {
         where.order_date = {
            [Op.gte]: new Date(startDate),
            [Op.lte]: new Date(endDate)
         };
      }

      if (products && products.length) {
         where.products = products;
      }

      const orders = await getOrders(where);
      res.json({ message: 'Wyszukane zamówienia', orders });
   } catch (err) {
      errorHandler(err, res)
   }
};

module.exports = getOrdersService;
