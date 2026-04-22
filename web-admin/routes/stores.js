// routes/stores.js
// CRUD quán ăn

const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET /stores — danh sách quán ăn
router.get('/', async (req, res) => {
  const snapshot = await db.collection('Stores').get();
  const stores = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  res.render('stores/list', { title: 'Quản lý Quán ăn', page: 'stores', stores, message: req.query.message || null });
});

// GET /stores/new — form thêm quán mới
router.get('/new', (req, res) => {
  res.render('stores/form', { title: 'Thêm Quán ăn', page: 'stores', store: null });
});

// POST /stores — lưu quán mới vào Firestore
router.post('/', async (req, res) => {
  const data = {
    name: req.body.name,
    description: req.body.description,
    address: req.body.address,
    phone: req.body.phone,
    imageUrl: req.body.imageUrl,
    rating: parseFloat(req.body.rating) || 0,
    deliveryTime: req.body.deliveryTime,
    deliveryFee: parseInt(req.body.deliveryFee) || 0,
    isOpen: req.body.isOpen === 'true',
  };
  await db.collection('Stores').add(data);
  res.redirect('/stores?message=Đã thêm quán ăn thành công');
});

// GET /stores/:id/edit — form sửa quán
router.get('/:id/edit', async (req, res) => {
  const doc = await db.collection('Stores').doc(req.params.id).get();
  if (!doc.exists) return res.redirect('/stores');
  res.render('stores/form', {
    title: 'Sửa Quán ăn',
    page: 'stores',
    store: { id: doc.id, ...doc.data() }
  });
});

// PUT /stores/:id — cập nhật thông tin quán
router.put('/:id', async (req, res) => {
  const data = {
    name: req.body.name,
    description: req.body.description,
    address: req.body.address,
    phone: req.body.phone,
    imageUrl: req.body.imageUrl,
    rating: parseFloat(req.body.rating) || 0,
    deliveryTime: req.body.deliveryTime,
    deliveryFee: parseInt(req.body.deliveryFee) || 0,
    isOpen: req.body.isOpen === 'true',
  };
  await db.collection('Stores').doc(req.params.id).update(data);
  res.redirect('/stores?message=Đã cập nhật quán ăn thành công');
});

// DELETE /stores/:id — xóa quán
router.delete('/:id', async (req, res) => {
  await db.collection('Stores').doc(req.params.id).delete();
  res.redirect('/stores?message=Đã xóa quán ăn');
});

module.exports = router;
