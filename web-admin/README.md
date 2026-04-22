# FoodNow Web Admin

Web interface quản lý dữ liệu ứng dụng FoodNow.  
Môn học: **Web Service Development** | Nền tảng: **NodeJS + Express**

## Cài đặt & Chạy

### 1. Cài đặt dependencies
```bash
cd web-admin
npm install
```

### 2. Thêm Firebase Service Account Key
- Truy cập [Firebase Console](https://console.firebase.google.com/) → Project Settings → Service Accounts
- Nhấn **Generate new private key** → tải file JSON
- Đổi tên thành `serviceAccountKey.json`
- Đặt vào thư mục `web-admin/config/`

### 3. Chạy ứng dụng
```bash
node server.js
```
Mở trình duyệt: **http://localhost:3009**

## Tính năng

| Trang | URL | Chức năng |
|-------|-----|-----------|
| Dashboard | `/` | Thống kê tổng quan |
| Quán ăn | `/stores` | Thêm / sửa / xóa quán |
| Món ăn | `/foods` | Thêm / sửa / xóa món, filter theo quán |
| Danh mục | `/categories` | Thêm / sửa / xóa danh mục |
| Đơn hàng | `/orders` | Xem + cập nhật trạng thái |
| Người dùng | `/users` | Xem danh sách |

## Công nghệ sử dụng
- **Express.js** — web framework
- **EJS** — template engine (server-side render)
- **express-ejs-layouts** — layout chung cho các trang
- **method-override** — hỗ trợ PUT/DELETE từ form HTML
- **Firebase Admin SDK** — kết nối Firestore
- **Bootstrap 5** — giao diện (CDN)



  Thông tin đăng nhập mặc định (dev):

   - Username: admin
   - Password: Admin@123


  Để tạo bcrypt hash mới cho mật khẩu:

   node -e "const b=require('bcryptjs'); 
  b.hash('matkhaucuaban',10).then(h=>console.log(h))"