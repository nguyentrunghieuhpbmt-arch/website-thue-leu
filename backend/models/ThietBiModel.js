const mongoose = require('mongoose');

const thietBiSchema = new mongoose.Schema({
    ten_thiet_bi: String,
    mo_ta: String,
    gia_thue_ngay: Number,
    so_luong_kho: Number
});

module.exports = mongoose.model('ThietBi', thietBiSchema, 'thiet_bi');