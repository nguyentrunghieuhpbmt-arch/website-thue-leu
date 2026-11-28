const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/camping_rental';

const thietBiSchema = new mongoose.Schema({
  ten_thiet_bi: String,
  mo_ta: String,
  gia_thue_ngay: Number,
  so_luong_kho: Number
});

const ThietBi = mongoose.model('ThietBi', thietBiSchema, 'thiet_bi');

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Đã kết nối MongoDB...');

    await ThietBi.deleteMany({});

    await ThietBi.insertMany([
      {
        ten_thiet_bi: 'Combo 1 Người - Đơn Tiện Lợi',
        mo_ta: '1 Lều 2 người, 1 Tấm cách nhiệt, 1 Túi ngủ đơn, 1 Đèn lều',
        gia_thue_ngay: 150000,
        so_luong_kho: 10
      },
      {
        ten_thiet_bi: 'Combo 2 Người - Cặp Đôi VIP',
        mo_ta: '1 Lều 4 người, 2 Tấm cách nhiệt, 2 Túi ngủ, 1 Bạt picnic, 1 Đèn lều',
        gia_thue_ngay: 300000,
        so_luong_kho: 10
      },
      {
        ten_thiet_bi: 'Combo 3 Người - Nhóm Nhỏ',
        mo_ta: '1 Lều 4 người, 3 Tấm cách nhiệt, 3 Túi ngủ, 1 Bạt, 1 Đèn, 1 Bếp nướng mini',
        gia_thue_ngay: 350000,
        so_luong_kho: 8
      },
      {
        ten_thiet_bi: 'Combo 5 Người - Gia Đình / Nhóm Vừa',
        mo_ta: '1 Lều 6 người, 5 Cách nhiệt & Túi ngủ, 1 Bộ bàn ghế, Bạt, Đèn, Bếp nướng',
        gia_thue_ngay: 500000,
        so_luong_kho: 6
      },
      {
        ten_thiet_bi: 'Combo 7 Người - Team Lớn',
        mo_ta: '1 Lều 10 người, 7 Cách nhiệt & Túi ngủ, 2 Bộ bàn ghế, Bếp nướng, Thùng đá',
        gia_thue_ngay: 700000,
        so_luong_kho: 5
      },
      {
        ten_thiet_bi: 'Combo 10 Người - Tập Thể',
        mo_ta: '2 Lều 10 người, 10 Cách nhiệt & Túi ngủ, 3 Bộ bàn ghế, 2 Bạt, Bếp lớn, Thùng đá',
        gia_thue_ngay: 1100000,
        so_luong_kho: 3
      }
    ]);

    console.log('🎉 Đã thêm 6 gói Combo vào MongoDB thành công!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi nạp dữ liệu:', error);
    process.exit(1);
  }
};

seedDatabase();