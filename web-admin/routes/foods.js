// routes/foods.js
// CRUD món ăn

const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// GET /foods — danh sách món ăn (có thể filter theo storeId)
router.get('/', async (req, res) => {
  const storeId = req.query.storeId || '';

  let query = db.collection('Foods');
  if (storeId) query = query.where('storeId', '==', storeId);

  const [foodsSnap, storesSnap, categoriesSnap] = await Promise.all([
    query.get(),
    db.collection('Stores').get(),
    db.collection('Categories').get(),
  ]);

  const foods = foodsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  const stores = storesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  const categories = categoriesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  res.render('foods/list', {
    title: 'Quản lý Món ăn', page: 'foods',
    foods, stores, categories,
    selectedStoreId: storeId,
    message: req.query.message || null
  });
});

// GET /foods/new — form thêm món mới
router.get('/new', async (req, res) => {
  const [storesSnap, categoriesSnap] = await Promise.all([
    db.collection('Stores').get(),
    db.collection('Categories').get(),
  ]);
  const stores = storesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  const categories = categoriesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  res.render('foods/form', { title: 'Thêm Món ăn', page: 'foods', food: null, stores, categories });
});

// POST /foods — lưu món mới
router.post('/', async (req, res) => {
  const data = {
    title: req.body.title,
    description: req.body.description,
    price: parseInt(req.body.price) || 0,
    imageUrl: req.body.imageUrl,
    rating: parseFloat(req.body.rating) || 0,
    storeId: req.body.storeId,
    categoryId: req.body.categoryId,
    isAvailable: req.body.isAvailable === 'true',
  };
  await db.collection('Foods').add(data);
  res.redirect('/foods?message=Đã thêm món ăn thành công');
});

// GET /foods/:id/edit — form sửa món
router.get('/:id/edit', async (req, res) => {
  const [doc, storesSnap, categoriesSnap] = await Promise.all([
    db.collection('Foods').doc(req.params.id).get(),
    db.collection('Stores').get(),
    db.collection('Categories').get(),
  ]);
  if (!doc.exists) return res.redirect('/foods');
  const stores = storesSnap.docs.map(d => ({ id: d.id, ...d.data() }));
  const categories = categoriesSnap.docs.map(d => ({ id: d.id, ...d.data() }));
  res.render('foods/form', {
    title: 'Sửa Món ăn', page: 'foods',
    food: { id: doc.id, ...doc.data() },
    stores, categories
  });
});

// PUT /foods/:id — cập nhật món ăn
router.put('/:id', async (req, res) => {
  const data = {
    title: req.body.title,
    description: req.body.description,
    price: parseInt(req.body.price) || 0,
    imageUrl: req.body.imageUrl,
    rating: parseFloat(req.body.rating) || 0,
    storeId: req.body.storeId,
    categoryId: req.body.categoryId,
    isAvailable: req.body.isAvailable === 'true',
  };
  await db.collection('Foods').doc(req.params.id).update(data);
  res.redirect('/foods?message=Đã cập nhật món ăn thành công');
});

// DELETE /foods/:id — xóa món ăn
router.delete('/:id', async (req, res) => {
  await db.collection('Foods').doc(req.params.id).delete();
  res.redirect('/foods?message=Đã xóa món ăn');
});

module.exports = router;
