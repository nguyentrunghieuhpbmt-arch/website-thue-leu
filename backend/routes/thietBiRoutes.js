const express = require('express');
const router = express.Router();
const ThietBiController = require('../controllers/ThietBiController');


router.get('/', ThietBiController.layDanhSach);

module.exports = router;