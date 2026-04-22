// config/firebase.js
// Khởi tạo Firebase Admin SDK để kết nối Firestore

const admin = require('firebase-admin');
const path = require('path');

// Đặt file serviceAccountKey.json vào thư mục config/
const serviceAccount = require(path.join(__dirname, 'serviceAccountKey.json'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Lấy instance Firestore
const db = admin.firestore();

module.exports = db;
