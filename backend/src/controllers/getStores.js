const { Store } = require('../models');

const getStores = async () => {
   const stores = await Store.findAll();

   return stores;
};

module.exports = getStores;
