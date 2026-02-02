const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    const passwordHash = bcrypt.hashSync('maslo', 10);
    const usersData = [
      { userName: 'owner_techworld', passwordHash, role: 'OWNER', store_id: 1 },
      { userName: 'owner_electrohome', passwordHash, role: 'OWNER', store_id: 2 },
      { userName: 'owner_gigatech', passwordHash, role: 'OWNER', store_id: 3 },
      { userName: 'owner_homeelectro', passwordHash, role: 'OWNER', store_id: 4 },
    ];

    await queryInterface.bulkInsert('users', usersData);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
