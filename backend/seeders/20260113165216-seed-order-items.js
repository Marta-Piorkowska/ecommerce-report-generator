function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

module.exports = {
  async up(queryInterface, Sequelize) {
    const orders = await queryInterface.sequelize.query(
      `SELECT id FROM orders;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const products = await queryInterface.sequelize.query(
      `SELECT id, product_name, product_price FROM products;`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const orderItemsToInsert = [];

    for (const order of orders) {
      const itemsInOrder = getRandomInt(1, 5);

      for (let i = 0; i < itemsInOrder; i++) {
        const product = products[getRandomInt(0, products.length - 1)];
        const quantity = getRandomInt(1, 3);

        orderItemsToInsert.push({
          order_id: order.id,
          product_id: product.id,
          item_name: product.product_name,
          quantity,
          price_at_purchase: product.product_price
        });
      }
    }

    await queryInterface.bulkInsert('OrderItems', orderItemsToInsert, {});

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('OrderItems', null, {});
  }
};