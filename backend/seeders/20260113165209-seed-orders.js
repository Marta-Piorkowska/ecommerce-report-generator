function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomFloat(min, max, decimals = 2) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

module.exports = {
  async up(queryInterface, Sequelize) {
    const users = await queryInterface.sequelize.query(
      `SELECT id, store_id FROM users WHERE role = 'OWNER';`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const products = await queryInterface.sequelize.query(
      `SELECT id, product_name, product_price FROM products;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 90);

    const ordersToInsert = [];

    for (const user of users) {
      const storeId = user.store_id;

      for (let i = 0; i < 100; i++) {
        const orderDate = randomDate(startDate, today);

        const itemsCount = Math.floor(Math.random() * 5) + 1;
        let totalAmount = 0;

        for (let j = 0; j < itemsCount; j++) {
          const product = products[Math.floor(Math.random() * products.length)];
          const quantity = Math.floor(Math.random() * 3) + 1;
          totalAmount += product.product_price * quantity;
        }

        ordersToInsert.push({
          store_id: storeId,
          user_id: user.id,
          order_date: orderDate,
          total_amount: totalAmount
        });
      }
    }

    await queryInterface.bulkInsert('orders', ordersToInsert, {});
    console.log(`✅ Seeded ${ordersToInsert.length} orders successfully`);

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('orders', null, {});
  }
};