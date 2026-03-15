const express = require('express');
const router = express.Router();
const { getVehicles, addVehicle, deleteVehicle } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.route('/vehicles').get(protect, getVehicles).post(protect, addVehicle);
router.route('/vehicles/:id').delete(protect, deleteVehicle);

module.exports = router;
