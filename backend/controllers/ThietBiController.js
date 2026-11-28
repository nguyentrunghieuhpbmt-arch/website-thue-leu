const ThietBi = require('../models/ThietBiModel');

class ThietBiController {
    static async layDanhSach(req, res) {
        try {
            const duLieu = await ThietBi.find();
            res.json({ trang_thai: 'thanh_cong', du_lieu: duLieu });
        } catch (error) {
            console.error(error);
            res.status(500).json({ trang_thai: 'loi', thong_bao: 'Lỗi máy chủ' });
        }
    }
}

module.exports = ThietBiController;