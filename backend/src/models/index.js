const Order = require('./Order/model');
const OrderItem = require('./OrderItem/model');
const Product = require('./Product/model');
const Store = require('./Store/model');
const User = require('./User/model');

require('./OrderItem/relations')({ Order, OrderItem, Product });
require('./Order/relations')({ Store, User, Order, OrderItem });
require('./Product/relations')({ OrderItem, Product });
require('./Store/relations')({ Store, User, Order });
require('./User/relations')({ User, Order, Store });

module.exports = {
   Store,
   Order,
   OrderItem,
   User,
   Product
};
