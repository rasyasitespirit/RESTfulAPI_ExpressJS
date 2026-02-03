const express = require('express');
const ProductCategoryController = require('../controllers/ProductCategoryController');

const pcRoute = express.Router();

pcRoute.get('/productcategories', ProductCategoryController.index);
pcRoute.get('/productcategories/:category_id', ProductCategoryController.show);
pcRoute.post('/productcategories', ProductCategoryController.store);
pcRoute.patch('/productcategories/:category_id', ProductCategoryController.update);
pcRoute.delete('/productcategories/:category_id', ProductCategoryController.destroy);

module.exports = pcRoute;
