const express = require('express');

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductStats
} = require('../controllers/productController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all product endpoints
router.use(protect);

// Create a product
router.post('/', createProduct);

// Get product statistics
router.get('/stats', getProductStats);

// Get all products
router.get('/', getProducts);

// Get one product
router.get('/:id', getProductById);

// Update a product
router.put('/:id', updateProduct);

// Delete a product
router.delete('/:id', deleteProduct);

module.exports = router;