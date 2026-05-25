const express = require('express');
const router = express.Router();
const { 
    getAllPenduduk, 
    getPendudukById, 
    createPenduduk, 
    updatePenduduk, 
    deletePenduduk 
} = require('../controllers/pendudukController');
const verifyToken = require('../middlewares/authMiddleware');

// Gunakan middleware verifyToken agar semua endpoint ini privat (wajib login)
router.use(verifyToken);

router.get('/', getAllPenduduk);
router.get('/:id', getPendudukById);
router.post('/', createPenduduk);
router.put('/:id', updatePenduduk);
router.delete('/:id', deletePenduduk);

module.exports = router;
