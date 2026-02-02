const { User, Store } = require('../models');
const bcrypt = require('bcrypt');
require('dotenv').config();

const registerUser = async ({
   userName,
   password,
   isStoreNew,
   storeName,
   store_id
}) => {
   const userNameExists = await User.findOne({
      where: { userName }
   });

   if (userNameExists) {
      throw new Error('User already exists')
   }

   let storeID = store_id;

   if (isStoreNew) {
      const storeNameExists = await Store.findOne({
         where: { name: storeName }
      });

      if (storeNameExists) {
         throw new Error('Store already exists')
      }

      const newStore = await Store.create({
         name: storeName
      });

      storeID = newStore.id;
   }

   const passwordHash = await bcrypt.hash(password, 10);

   const user = await User.create({
      userName,
      passwordHash,
      role: 'OWNER',
      store_id: storeID
   });


   return user;
};

module.exports = registerUser;
