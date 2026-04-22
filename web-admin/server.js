// server.js
// Entry point của ứng dụng Express

const express = require('express');
const methodOverride = require('method-override');
const expressLayouts = require('express-ejs-layouts');
const session = require('express-session');
const path = require('path');
const { requireLogin } = require('./middleware/auth');

const app = express();
const PORT = 3009;

// --- Cấu hình middleware ---

// Parse body của form HTML
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cho phép dùng method PUT/DELETE từ form HTML (qua ?_method=PUT)
app.use(methodOverride('_method'));

// Thư mục chứa file tĩnh (CSS, ảnh)
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'foodnow-admin-secret-dev',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 8 * 60 * 60 * 1000, // 8 giờ
  },
}));

// Sử dụng EJS làm template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Sử dụng express-ejs-layouts để dùng chung layout
app.use(expressLayouts);
app.set('layout', 'layout');

// Truyền thông tin admin vào mọi view (dùng trong layout)
app.use((req, res, next) => {
  res.locals.admin = req.session.admin || null;
  next();
});

// --- Đăng ký các routes ---

// Route đăng nhập / đăng xuất (không cần bảo vệ)
app.use('/', require('./routes/auth'));

// Bảo vệ tất cả route bên dưới
app.use(requireLogin);

app.use('/', require('./routes/index'));
app.use('/stores', require('./routes/stores'));
app.use('/foods', require('./routes/foods'));
app.use('/categories', require('./routes/categories'));
app.use('/orders', require('./routes/orders'));
app.use('/users', require('./routes/users'));

// --- Khởi động server ---
app.listen(PORT, () => {
  console.log(`✅ FoodNow Admin đang chạy tại: http://localhost:${PORT}`);
});

