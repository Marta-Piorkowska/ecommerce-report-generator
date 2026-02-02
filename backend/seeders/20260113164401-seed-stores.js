module.exports = {
  async up(queryInterface) {
    const storesData = [
      { name: 'TechWorld' },
      { name: 'ElectroHome' },
      { name: 'GigaTech' },
      { name: 'HomeElectro' },
    ];

    await queryInterface.bulkInsert('stores', storesData);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('stores', null, {});
  }
};
