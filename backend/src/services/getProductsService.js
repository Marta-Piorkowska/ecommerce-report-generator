const getProducts = require('../controllers/getProducts');
const { errorHandler } = require('../middleware/errorHandler');

const getProductsService = async (req, res) => {
   try {
      const products = await getProducts();
      res.json({ message: 'Dostępne przedmioty', products });
   } catch (err) {
      errorHandler(err, res)
   }
};

module.exports = getProductsService;
