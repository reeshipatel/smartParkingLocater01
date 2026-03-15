const User = require('../models/User');

// @desc    Get user vehicles
// @route   GET /api/users/vehicles
// @access  Private
const getVehicles = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            res.json(user.vehicles || []);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a vehicle
// @route   POST /api/users/vehicles
// @access  Private
const addVehicle = async (req, res, next) => {
    console.log('addVehicle called with body:', req.body);
    const { vehicleType, size, model, numberNumber } = req.body;

    try {
        const user = await User.findById(req.user._id);
        if (user) {
            const newVehicle = { vehicleType, size, model, numberNumber };
            user.vehicles.push(newVehicle);
            await user.save();
            res.status(201).json(user.vehicles);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a vehicle
// @route   DELETE /api/users/vehicles/:id
// @access  Private
const deleteVehicle = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.vehicles = user.vehicles.filter(
                (v) => v._id.toString() !== req.params.id
            );
            await user.save();
            res.json(user.vehicles);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getVehicles, addVehicle, deleteVehicle };
