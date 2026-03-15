const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        lot: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'ParkingLot',
        },
        date: {
            type: String, // Storing as string YYYY-MM-DD for simplicity
            required: true,
        },
        startTime: {
            type: String, // HH:mm
            required: true,
        },
        duration: {
            type: Number, // in hours
            required: true,
        },
        totalPrice: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            required: true,
            default: 'active', // active, completed, cancelled
        },
        vehicleNumber: {
            type: String,
            required: true,
        },
        vehicleType: {
            type: String,
            required: true,
        },
        slotSize: {
            type: String,
            required: true,
            enum: ['compact', 'standard', 'large'],
        },
        isValetRequested: {
            type: Boolean,
            default: false
        },
        valetCharge: {
            type: Number,
            default: 0
        },
        bayNumber: {
            type: String,
        }
    },
    {
        timestamps: true,
    }
);

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
