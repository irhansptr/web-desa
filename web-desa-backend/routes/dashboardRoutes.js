const express = require('express');
const router = express.Router();
const { getStatistik } = require('../controllers/dashboardController');
const verifyToken = require('../middlewares/authMiddleware');

// Lindungi route dengan JWT
router.use(verifyToken);

router.get('/statistik', getStatistik);

module.exports = router;
