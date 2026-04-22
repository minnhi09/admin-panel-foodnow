// routes/auth.js
// Xử lý đăng nhập / đăng xuất

const express = require('express');
const router = express.Router();
const { adminAccount, verifyPassword } = require('../config/auth');

// GET /login — hiển thị form đăng nhập
router.get('/login', (req, res) => {
  if (req.session && req.session.admin) {
    return res.redirect('/');
  }
  res.render('auth/login', {
    layout: 'auth/layout',
    title: 'Đăng nhập',
    error: req.query.error || null,
  });
});

// POST /login — xác thực tài khoản
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.render('auth/login', {
      layout: 'auth/layout',
      title: 'Đăng nhập',
      error: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.',
    });
  }

  const usernameMatch = username === adminAccount.username;
  const passwordMatch = await verifyPassword(password);

  if (!usernameMatch || !passwordMatch) {
    return res.render('auth/login', {
      layout: 'auth/layout',
      title: 'Đăng nhập',
      error: 'Tên đăng nhập hoặc mật khẩu không đúng.',
    });
  }

  req.session.admin = {
    username: adminAccount.username,
    displayName: adminAccount.displayName,
  };

  res.redirect('/');
});

// POST /logout — xoá session và về trang đăng nhập
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;
