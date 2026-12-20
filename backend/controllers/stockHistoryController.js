const Product = require('../models/productModel');
const StockHistory = require('../models/stockHistoryModel');

const getStockHistory = async (req, res) => {
  try {
    const history = await StockHistory.find().sort({ date: -1 });

    res.status(200).json({
      success: true,
      history
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const createStockMovement = async (req, res) => {
  try {
    const { productId, quantity, movementType, note } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    const amount = Number(quantity);

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        message: 'Invalid quantity'
      });
    }

    if (!['IN', 'OUT'].includes(movementType)) {
      return res.status(400).json({
        message: 'Invalid movement type'
      });
    }

    const previousStock = product.stock;
    const newStock = movementType === 'IN'
      ? previousStock + amount
      : previousStock - amount;

    if (newStock < 0) {
      return res.status(400).json({
        message: 'Insufficient stock'
      });
    }

    product.stock = newStock;

    if (movementType === 'IN') {
      product.lastRestockedDate = new Date();
    }

    await product.save();

    const history = await StockHistory.create({
      product: product._id,
      productName: product.name,
      previousStock,
      quantityChanged: amount,
      newStock,
      movementType,
      note: note || ''
    });

    res.status(201).json({
      success: true,
      history
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getStockHistory,
  createStockMovement
};