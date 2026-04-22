// middleware/auth.js
// Bảo vệ các route: yêu cầu đăng nhập trước khi truy cập

function requireLogin(req, res, next) {
  if (req.session && req.session.admin) {
    return next();
  }
  res.redirect('/login');
}

module.exports = { requireLogin };
