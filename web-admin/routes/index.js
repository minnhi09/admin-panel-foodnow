// routes/index.js
// Dashboard — hiển thị thống kê tổng quan

const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET / — trang dashboard
router.get('/', async (req, res) => {
  try {
    // Đếm số lượng documents trong mỗi collection
    const [stores, foods, categories, orders, users] = await Promise.all([
      db.collection('Stores').get(),
      db.collection('Foods').get(),
      db.collection('Categories').get(),
      db.collection('Orders').get(),
      db.collection('Users').get(),
    ]);

    res.render('index', {
      title: 'Dashboard',
      page: 'dashboard',
      stats: {
        stores: stores.size,
        foods: foods.size,
        categories: categories.size,
        orders: orders.size,
        users: users.size,
      }
    });
  } catch (err) {
    res.render('index', {
      title: 'Dashboard',
      page: 'dashboard',
      error: 'Không thể kết nối Firebase: ' + err.message,
      stats: { stores: 0, foods: 0, categories: 0, orders: 0, users: 0 }
    });
  }
});

module.exports = router;
