const Booking = require('../models/Booking');
const ParkingLot = require('../models/ParkingLot');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { lotId, date, startTime, duration, totalPrice, vehicleNumber, vehicleType, slotSize, isValetRequested } = req.body;

    const lot = await ParkingLot.findById(lotId);

    if (!lot) {
        res.status(404).json({ message: 'Parking lot not found' });
        return;
    }

    // Check availability for specific slot size
    if (!lot.slotCategories || !lot.slotCategories[slotSize] || lot.slotCategories[slotSize].available <= 0) {
        res.status(400).json({ message: `No ${slotSize} spots available` });
        return;
    }

    const valetCharge = isValetRequested ? (lot.valetPrice || 0) : 0;

    // Find first available bay of the requested size
    const availableBay = lot.bays.find(bay => bay.type === slotSize && !bay.isOccupied);

    if (!availableBay) {
        res.status(400).json({ message: `No ${slotSize} spots available in the bay layout` });
        return;
    }

    const booking = new Booking({
        user: req.user._id,
        lot: lotId,
        date,
        startTime,
        duration,
        totalPrice,
        vehicleNumber,
        vehicleType,
        slotSize,
        isValetRequested,
        valetCharge,
        bayNumber: availableBay.bayNumber
    });

    const createdBooking = await booking.save();

    // Mark the bay as occupied in the lot
    availableBay.isOccupied = true;

    // Update availability counts
    if (lot.slotCategories && lot.slotCategories[slotSize]) {
        lot.slotCategories[slotSize].available = lot.bays.filter(b => b.type === slotSize && !b.isOccupied).length;
    }
    lot.availableSpots = lot.bays.filter(b => !b.isOccupied).length;

    await lot.save();

    res.status(201).json(createdBooking);
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id }).populate('lot', 'name location address');
    res.json(bookings);
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('user', 'id name').populate('lot', 'name');
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get bookings for lots owned by the user
// @route   GET /api/bookings/owner
// @access  Private/Owner
const getOwnerBookings = async (req, res) => {
    try {
        const myLots = await ParkingLot.find({ owner: req.user._id });
        const lotIds = myLots.map(lot => lot._id);

        const bookings = await Booking.find({ lot: { $in: lotIds } })
            .populate('user', 'name email phone')
            .populate('lot', 'name location');

        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update booking status (complete/cancel)
// @route   PUT /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            res.status(404).json({ message: 'Booking not found' });
            return;
        }

        const oldStatus = booking.status;
        booking.status = status;
        await booking.save();

        // If booking was active and is now completed/cancelled, free the bay
        if (oldStatus === 'active' && (status === 'completed' || status === 'cancelled')) {
            const lot = await ParkingLot.findById(booking.lot);
            if (lot && lot.bays) {
                const bay = lot.bays.find(b => b.bayNumber === booking.bayNumber);
                if (bay) {
                    bay.isOccupied = false;

                    // Update occupancy counts
                    if (lot.slotCategories && lot.slotCategories[booking.slotSize]) {
                        lot.slotCategories[booking.slotSize].available = lot.bays.filter(b => b.type === booking.slotSize && !b.isOccupied).length;
                    }
                    lot.availableSpots = lot.bays.filter(b => !b.isOccupied).length;

                    await lot.save();
                }
            }
        }

        res.json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { createBooking, getMyBookings, getBookings, getOwnerBookings, updateBookingStatus };
