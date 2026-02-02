require('dotenv').config();
const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
   dialect: process.env.DB_DIALECT,
   storage: path.join(__dirname, '../../database.sqlite'),
   logging: false
});

module.exports = sequelize;
