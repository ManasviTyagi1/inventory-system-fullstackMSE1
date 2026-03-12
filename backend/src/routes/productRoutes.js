const express = require('express');
const router = express.Router();

const {
  createProduct,
  getAllProducts,
  searchByName,
  filterByCategory,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

// ⚠️  IMPORTANT: /search and /category must be declared BEFORE /:id
// Otherwise Express treats "search" and "category" as IDs

router.get('/search', searchByName);           // GET /products/search?name=xyz
router.get('/category', filterByCategory);     // GET /products/category?cat=xyz

router.route('/')
  .get(getAllProducts)                          // GET    /products
  .post(createProduct);                         // POST   /products

router.route('/:id')
  .get(getProductById)                          // GET    /products/:id
  .put(updateProduct)                           // PUT    /products/:id
  .delete(deleteProduct);                       // DELETE /products/:id

module.exports = router;
