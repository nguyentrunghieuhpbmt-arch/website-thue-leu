const mongoose = require('mongoose');
const Category = require('./models/categoryModel');
const Equipment = require('./models/equipmentModel');

const MONGO_URI = 'mongodb://127.0.0.1:27017/camping_rental';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Đã kết nối MongoDB...');

  
    await Category.deleteMany({});
    await Equipment.deleteMany({});

 
    const categories = await Category.insertMany([
      {
        ten_danh_muc: 'Combo Cắm Trại',
        mo_ta: 'Các gói combo trọn gói từ 1 đến 10 người (áp dụng 1-3 ngày)'
      },
      {
        ten_danh_muc: 'Phụ Thu & Thiết Bị Lẻ',
        mo_ta: 'Gói phụ thu thêm người và các dụng cụ thuê lẻ'
      }
    ]);

    const comboCatId = categories[0]._id; // Tương ứng ma_danh_muc = 1
    const leCatId = categories[1]._id;    // Tương ứng ma_danh_muc = 2

   
    await Equipment.insertMany([
      {
        ten_thiet_bi: 'Combo 1 Người - Đơn Tiện Lợi',
        ma_danh_muc: comboCatId,
        mo_ta: '1 Lều 2 người, 1 Tấm cách nhiệt, 1 Túi ngủ đơn, 1 Đèn lều',
        gia_thue_ngay: 150000,
        so_luong_kho: 10
      },
      {
        ten_thiet_bi: 'Combo 2 Người - Cặp Đôi VIP',
        ma_danh_muc: comboCatId,
        mo_ta: '1 Lều 4 người, 2 Tấm cách nhiệt, 2 Túi ngủ, 1 Bạt picnic, 1 Đèn lều',
        gia_thue_ngay: 300000,
        so_luong_kho: 10
      },
      {
        ten_thiet_bi: 'Combo 3 Người - Nhóm Nhỏ',
        ma_danh_muc: comboCatId,
        mo_ta: '1 Lều 4 người, 3 Tấm cách nhiệt, 3 Túi ngủ, 1 Bạt, 1 Đèn, 1 Bếp nướng mini',
        gia_thue_ngay: 350000,
        so_luong_kho: 8
      },
      {
        ten_thiet_bi: 'Combo 5 Người - Gia Đình / Nhóm Vừa',
        ma_danh_muc: comboCatId,
        mo_ta: '1 Lều 6 người, 5 Cách nhiệt & Túi ngủ, 1 Bộ bàn ghế, Bạt, Đèn, Bếp nướng',
        gia_thue_ngay: 500000,
        so_luong_kho: 6
      },
      {
        ten_thiet_bi: 'Combo 7 Người - Team Lớn',
        ma_danh_muc: comboCatId,
        mo_ta: '1 Lều 10 người, 7 Cách nhiệt & Túi ngủ, 2 Bộ bàn ghế, Bếp nướng, Thùng đá',
        gia_thue_ngay: 700000,
        so_luong_kho: 5
      },
      {
        ten_thiet_bi: 'Combo 10 Người - Tập Thể',
        ma_danh_muc: comboCatId,
        mo_ta: '2 Lều 10 người, 10 Cách nhiệt & Túi ngủ, 3 Bộ bàn ghế, 2 Bạt, Bếp lớn, Thùng đá',
        gia_thue_ngay: 1100000,
        so_luong_kho: 3
      },
      {
        ten_thiet_bi: 'Gói Phụ Thu 1 Người Phát Sinh',
        ma_danh_muc: leCatId,
        mo_ta: '1 Tấm cách nhiệt + 1 Túi ngủ cá nhân + 1 Ghế xếp',
        gia_thue_ngay: 35000,
        so_luong_kho: 50
      }
    ]);

    console.log('🎉 Đã thêm dữ liệu mẫu (Danh mục & Combo) thành công!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi nạp dữ liệu:', error);
    process.exit(1);
  }
};

seedDatabase();