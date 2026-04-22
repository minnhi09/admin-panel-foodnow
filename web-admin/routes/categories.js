// routes/categories.js
// CRUD danh mục món ăn

const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET /categories — danh sách danh mục
router.get('/', async (req, res) => {
  const snapshot = await db.collection('Categories').get();
  const categories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  res.render('categories/list', {
    title: 'Quản lý Danh mục', page: 'categories',
    categories, message: req.query.message || null
  });
});

// GET /categories/new — form thêm danh mục
router.get('/new', (req, res) => {
  res.render('categories/form', { title: 'Thêm Danh mục', page: 'categories', category: null });
});

// POST /categories — lưu danh mục mới
router.post('/', async (req, res) => {
  const data = {
    name: req.body.name,
    imageUrl: req.body.imageUrl,
  };
  await db.collection('Categories').add(data);
  res.redirect('/categories?message=Đã thêm danh mục thành công');
});

// GET /categories/:id/edit — form sửa danh mục
router.get('/:id/edit', async (req, res) => {
  const doc = await db.collection('Categories').doc(req.params.id).get();
  if (!doc.exists) return res.redirect('/categories');
  res.render('categories/form', {
    title: 'Sửa Danh mục', page: 'categories',
    category: { id: doc.id, ...doc.data() }
  });
});

// PUT /categories/:id — cập nhật danh mục
router.put('/:id', async (req, res) => {
  const data = {
    name: req.body.name,
    imageUrl: req.body.imageUrl,
  };
  await db.collection('Categories').doc(req.params.id).update(data);
  res.redirect('/categories?message=Đã cập nhật danh mục thành công');
});

// DELETE /categories/:id — xóa danh mục
router.delete('/:id', async (req, res) => {
  await db.collection('Categories').doc(req.params.id).delete();
  res.redirect('/categories?message=Đã xóa danh mục');
});

module.exports = router;
