// config/db.js (hoặc db.js tùy cấu trúc thư mục của bạn)
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/camping_rental';

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Đã kết nối MongoDB thành công');
    } catch (err) {
        console.error('❌ Lỗi kết nối MongoDB:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;