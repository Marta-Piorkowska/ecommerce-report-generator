const { User, Store } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const loginUser = async ({
   userName,
   password,
}) => {
   const user = await User.findOne({ where: { userName } });
   if (!user) {
      throw new Error('Nieprawidłowy login lub hasło');
   }

   const validPassword = await bcrypt.compare(password, user.passwordHash);
   if (!validPassword) {
      throw new Error('Nieprawidłowy login lub hasło');
   }

   const store = await Store.findOne({ where: { id: user.store_id } });

   const token = jwt.sign(
      { id: user.id, userName: user.userName, storeId: user.store_id, storeName: store.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
   );

   return { user: { id: user.id, userName: user.userName, storeId: user.store_id, storeName: store.name, role: user.role }, token };
};


module.exports = loginUser;
