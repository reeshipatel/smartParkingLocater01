const ParkingLot = require('../models/ParkingLot');

// @desc    Fetch all lots
// @route   GET /api/lots
// @access  Public
const getLots = async (req, res) => {
    const { location } = req.query;
    let query = {};

    if (location) {
        query = {
            $or: [
                { name: { $regex: location, $options: 'i' } },
                { location: { $regex: location, $options: 'i' } }
            ]
        };
    }

    const lots = await ParkingLot.find(query);
    res.json(lots);
};

// @desc    Fetch single lot
// @route   GET /api/lots/:id
// @access  Public
const getLotById = async (req, res) => {
    try {
        const lot = await ParkingLot.findById(req.params.id);

        if (lot) {
            res.json(lot);
        } else {
            res.status(404).json({ message: 'Lot not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Get lots for current owner
// @route   GET /api/lots/my
// @access  Private/Owner
const getMyLots = async (req, res) => {
    try {
        const lots = await ParkingLot.find({ owner: req.user._id });
        res.json(lots);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a lot
// @route   POST /api/lots
// @access  Private/Owner
const createLot = async (req, res) => {
    try {
        const {
            name,
            location,
            address,
            pricePerHour,
            features,
            image,
            latitude,
            longitude,
            hasValet,
            valetPrice,
            compactCount,
            standardCount,
            largeCount,
            compactPrice,
            standardPrice,
            largePrice
        } = req.body;

        const cCount = Number(compactCount) || 0;
        const sCount = Number(standardCount) || 0;
        const lCount = Number(largeCount) || 0;
        const cPrice = Number(compactPrice) || pricePerHour || 40;
        const sPrice = Number(standardPrice) || pricePerHour || 60;
        const lPrice = Number(largePrice) || pricePerHour || 100;
        const totalSpots = cCount + sCount + lCount;

        const bays = [];
        let counter = 1;

        // Add Compact Bays
        for (let i = 0; i < cCount; i++) {
            bays.push({ bayNumber: `B-${counter++}`, type: 'compact', isOccupied: false });
        }
        // Add Standard Bays
        for (let i = 0; i < sCount; i++) {
            bays.push({ bayNumber: `B-${counter++}`, type: 'standard', isOccupied: false });
        }
        // Add Large Bays
        for (let i = 0; i < lCount; i++) {
            bays.push({ bayNumber: `B-${counter++}`, type: 'large', isOccupied: false });
        }

        const lot = new ParkingLot({
            name,
            location,
            address,
            totalSpots,
            availableSpots: totalSpots,
            pricePerHour: sPrice, // Default to standard price
            features,
            image,
            latitude: latitude || 0,
            longitude: longitude || 0,
            slotCategories: {
                compact: { total: cCount, available: cCount, price: cPrice },
                standard: { total: sCount, available: sCount, price: sPrice },
                large: { total: lCount, available: lCount, price: lPrice }
            },
            hasValet: hasValet || false,
            valetPrice: valetPrice || 0,
            owner: req.user._id,
            bays
        });

        const createdLot = await lot.save();
        res.status(201).json(createdLot);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Delete a lot
// @route   DELETE /api/lots/:id
// @access  Private/Owner/Admin
const deleteLot = async (req, res) => {
    try {
        const lot = await ParkingLot.findById(req.params.id);

        if (lot) {
            // Only allow if owner or admin
            if (lot.owner.toString() !== req.user._id.toString() && !req.user.isAdmin) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await lot.deleteOne();
            res.json({ message: 'Lot removed' });
        } else {
            res.status(404).json({ message: 'Lot not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update a lot
// @route   PUT /api/lots/:id
// @access  Private/Owner
const updateLot = async (req, res) => {
    try {
        const lot = await ParkingLot.findById(req.params.id);

        if (lot) {
            if (lot.owner.toString() !== req.user._id.toString() && !req.user.isAdmin) {
                return res.status(401).json({ message: 'Not authorized' });
            }

            lot.name = req.body.name || lot.name;
            lot.location = req.body.location || lot.location;
            lot.address = req.body.address || lot.address;
            lot.pricePerHour = req.body.pricePerHour || lot.pricePerHour;
            lot.features = req.body.features || lot.features;
            lot.image = req.body.image || lot.image;
            lot.hasValet = req.body.hasValet !== undefined ? req.body.hasValet : lot.hasValet;
            lot.valetPrice = req.body.valetPrice !== undefined ? req.body.valetPrice : lot.valetPrice;
            lot.slotCategories = req.body.slotCategories || lot.slotCategories;

            const updatedLot = await lot.save();
            res.json(updatedLot);
        } else {
            res.status(404).json({ message: 'Lot not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update bays for a lot
// @route   PUT /api/lots/:id/bays
// @access  Private/Owner
const updateBays = async (req, res) => {
    try {
        const lot = await ParkingLot.findById(req.params.id);

        if (lot) {
            if (lot.owner.toString() !== req.user._id.toString() && !req.user.isAdmin) {
                return res.status(401).json({ message: 'Not authorized' });
            }

            lot.bays = req.body.bays;

            // Re-calculate totalSpots and availableSpots based on bays
            lot.totalSpots = lot.bays.length;
            lot.availableSpots = lot.bays.filter(b => !b.isOccupied).length;

            // Update slotCategories counts
            lot.slotCategories = {
                compact: {
                    total: lot.bays.filter(b => b.type === 'compact').length,
                    available: lot.bays.filter(b => b.type === 'compact' && !b.isOccupied).length,
                    price: lot.slotCategories?.compact?.price || lot.pricePerHour
                },
                standard: {
                    total: lot.bays.filter(b => b.type === 'standard').length,
                    available: lot.bays.filter(b => b.type === 'standard' && !b.isOccupied).length,
                    price: lot.slotCategories?.standard?.price || lot.pricePerHour
                },
                large: {
                    total: lot.bays.filter(b => b.type === 'large').length,
                    available: lot.bays.filter(b => b.type === 'large' && !b.isOccupied).length,
                    price: lot.slotCategories?.large?.price || lot.pricePerHour
                }
            };

            const updatedLot = await lot.save();
            res.json(updatedLot);
        } else {
            res.status(404).json({ message: 'Lot not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

module.exports = { getLots, getLotById, getMyLots, createLot, deleteLot, updateLot, updateBays };
