const express = require('express');

const router = express.Router();

const stockHistoryController = require('../controllers/stockHistoryController');

console.log('Stock History Controller:', stockHistoryController);

router.get('/', stockHistoryController.getStockHistory);

router.post('/', stockHistoryController.createStockMovement);

module.exports = router;