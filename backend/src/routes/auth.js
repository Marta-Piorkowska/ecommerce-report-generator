const express = require('express');
const { registerSchema } = require('./schemas/registerSchema');
const registerUserService = require('../services/registerUserService');
const validateRequest = require('../middleware/validateRequest');
const { loginSchema } = require('./schemas/loginSchema');
const loginService = require('../services/loginService');
const getStoresService = require('../services/getStoresService');
const getOrdersService = require('../services/getOrdersService');
const authRls = require('../middleware/authRls');
const getProductsService = require('../services/getProductsService');
const router = express.Router();

router.post('/register', validateRequest(registerSchema), (req, res) => {
   registerUserService(req, res);
});

router.post('/login', validateRequest(loginSchema), (req, res) => {
   loginService(req, res);
});

router.get('/stores', (req, res) => {
   getStoresService(req, res);
});

router.post('/orders', authRls, (req, res) => {
   getOrdersService(req, res);
});

router.get('/products', (req, res) => {
   getProductsService(req, res);
});


module.exports = router;
