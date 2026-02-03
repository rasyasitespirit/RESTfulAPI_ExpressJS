const express = require('express');
const ProductController = require('../controllers/ProductController');

const pRoute = express.Router();

pRoute.get('/products', ProductController.index);
pRoute.get('/products/:product_id', ProductController.show);
pRoute.post('/products', ProductController.store);
pRoute.patch('/products/:product_id', ProductController.update);
pRoute.delete('/products/:product_id', ProductController.destroy);

module.exports = pRoute;