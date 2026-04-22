// routes/users.js
// Xem danh sách người dùng (chỉ đọc)

const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET /users — danh sách người dùng
router.get('/', async (req, res) => {
  const snapshot = await db.collection('Users').get();
  const users = snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      createdAt: data.createdAt ? data.createdAt.toDate() : null,
    };
  });
  res.render('users/list', { title: 'Danh sách Người dùng', page: 'users', users });
});

module.exports = router;
