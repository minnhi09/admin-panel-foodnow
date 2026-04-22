// routes/orders.js
// Xem đơn hàng và cập nhật trạng thái

const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// Danh sách trạng thái hợp lệ và bước chuyển tiếp
const STATUS_NEXT = {
  'Đang xử lý': ['Đang giao', 'Đã hủy'],
  'Đang giao': ['Hoàn thành'],
  'Hoàn thành': [],
  'Đã hủy': [],
};

// GET /orders — danh sách đơn hàng (có thể filter theo status)
router.get('/', async (req, res) => {
  const filterStatus = req.query.status || '';

  let query = db.collection('Orders').orderBy('createdAt', 'desc');
  if (filterStatus) query = db.collection('Orders').where('status', '==', filterStatus);

  const snapshot = await query.get();
  const orders = snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      // Chuyển Firestore Timestamp sang Date nếu có
      createdAt: data.createdAt ? data.createdAt.toDate() : null,
      // Lấy danh sách trạng thái tiếp theo có thể chuyển
      nextStatuses: STATUS_NEXT[data.status] || [],
    };
  });

  res.render('orders/list', {
    title: 'Quản lý Đơn hàng', page: 'orders',
    orders,
    filterStatus,
    allStatuses: Object.keys(STATUS_NEXT),
    message: req.query.message || null
  });
});

// POST /orders/:id/status — cập nhật trạng thái đơn hàng
router.post('/:id/status', async (req, res) => {
  const newStatus = req.body.status;
  await db.collection('Orders').doc(req.params.id).update({ status: newStatus });
  res.redirect('/orders?message=Đã cập nhật trạng thái đơn hàng');
});

module.exports = router;
