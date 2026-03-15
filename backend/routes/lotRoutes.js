const express = require('express');
const router = express.Router();
const {
    getLots,
    getLotById,
    getMyLots,
    createLot,
    deleteLot,
    updateLot,
    updateBays,
} = require('../controllers/lotController');
const { protect, admin, owner } = require('../middleware/authMiddleware');

router.route('/').get(getLots).post(protect, owner, createLot);
router.route('/my').get(protect, owner, getMyLots);
router.route('/:id').get(getLotById).put(protect, owner, updateLot).delete(protect, owner, deleteLot);
router.route('/:id/bays').put(protect, owner, updateBays);

module.exports = router;
