const express = require('express');
const router = express.Router();
const {
    createBooking,
    getMyBookings,
    getBookings,
    getOwnerBookings,
    updateBookingStatus,
} = require('../controllers/bookingController');
const { protect, admin, owner } = require('../middleware/authMiddleware');

router.route('/').post(protect, createBooking).get(protect, admin, getBookings);
router.route('/my').get(protect, getMyBookings);
router.route('/owner').get(protect, owner, getOwnerBookings);
router.route('/:id/status').put(protect, updateBookingStatus);

module.exports = router;
