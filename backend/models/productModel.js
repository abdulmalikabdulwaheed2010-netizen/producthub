const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true
    },

    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative']
    },

    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true
    },

    stock: {
      type: Number,
      default: 0,
      min: [0, 'Stock cannot be negative']
    },

    stockEntryDate: {
      type: Date,
      default: Date.now
    },

    lastRestockedDate: {
      type: Date,
      default: Date.now
    },

    imageUrl: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;