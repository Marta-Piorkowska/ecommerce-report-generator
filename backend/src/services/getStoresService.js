const getStores = require('../controllers/getStores');
const { errorHandler } = require('../middleware/errorHandler');

const getStoresService = async (req, res) => {
   try {
      const stores = await getStores();
      res.json({ message: 'Dostępne sklepy', stores });
   } catch (err) {
      errorHandler(err, res)
   }
};

module.exports = getStoresService;
