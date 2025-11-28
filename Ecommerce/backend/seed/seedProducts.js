require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Bluetooth over-ear headphones with noise cancelling.',
    price: 2999,
    category: 'Electronics',
    imageUrl: 'https://via.placeholder.com/300x200?text=Headphones',
    inStock: true
  },
  {
    name: 'Gaming Mouse',
    description: 'Ergonomic mouse with RGB lighting.',
    price: 1499,
    category: 'Electronics',
    imageUrl: 'https://via.placeholder.com/300x200?text=Mouse',
    inStock: true
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Unisex solid color cotton t-shirt.',
    price: 499,
    category: 'Fashion',
    imageUrl: 'https://via.placeholder.com/300x200?text=T-Shirt',
    inStock: true
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes for daily training.',
    price: 1999,
    category: 'Footwear',
    imageUrl: 'https://via.placeholder.com/300x200?text=Shoes',
    inStock: true
  }
];

// Add more items to cross 20+ for pagination
for (let i = 1; i <= 30; i++) {
  products.push({
    name: `Sample Product ${i}`,
    description: `Demo description for product number ${i}.`,
    price: 100 + i * 10,
    category: i % 2 === 0 ? 'Electronics' : 'Fashion',
    imageUrl: `https://via.placeholder.com/300x200?text=Product+${i}`,
    inStock: i % 3 !== 0
  });
}

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Products seeded successfully');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
