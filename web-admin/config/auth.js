// config/auth.js
// Thông tin tài khoản admin
// Đọc từ biến môi trường, fallback về giá trị mặc định cho môi trường dev.
//
// Để tạo password hash mới:
//   node -e "const b=require('bcryptjs'); b.hash('matkhaucuaban',10).then(h=>console.log(h))"
// Sau đó đặt vào biến môi trường ADMIN_PASSWORD_HASH

const bcrypt = require('bcryptjs');

// Mặc định dev: admin / Admin@123
const DEFAULT_HASH = '$2b$10$hhw7Vm6MqsZ.OFfbyr7djOkVL228sLrBBD8gxs9JdeLgmpSVqtAam';

const adminAccount = {
  username: process.env.ADMIN_USERNAME || 'admin',
  passwordHash: process.env.ADMIN_PASSWORD_HASH || DEFAULT_HASH,
  displayName: process.env.ADMIN_DISPLAY_NAME || 'Quản trị viên',
};

async function verifyPassword(plainPassword) {
  return bcrypt.compare(plainPassword, adminAccount.passwordHash);
}

module.exports = { adminAccount, verifyPassword };
