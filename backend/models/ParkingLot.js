const mongoose = require('mongoose');

const parkingLotSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        location: {
            type: String, // e.g., 'Downtown', 'Airport'
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        totalSpots: {
            type: Number,
            required: true,
        },
        availableSpots: {
            type: Number,
            required: true,
        },
        pricePerHour: {
            type: Number,
            required: true,
        },
        features: [String], // e.g., ['CCTV', 'Covered']
        image: {
            type: String,
            required: false,
        },
        latitude: {
            type: Number,
            required: true,
        },
        longitude: {
            type: Number,
            required: true,
        },
        slotCategories: {
            compact: {
                total: { type: Number, default: 0 },
                available: { type: Number, default: 0 },
                price: { type: Number }
            },
            standard: {
                total: { type: Number, default: 0 },
                available: { type: Number, default: 0 },
                price: { type: Number }
            },
            large: {
                total: { type: Number, default: 0 },
                available: { type: Number, default: 0 },
                price: { type: Number }
            }
        },
        hasValet: {
            type: Boolean,
            default: false
        },
        valetPrice: {
            type: Number,
            default: 0
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User'
        },
        bays: [
            {
                bayNumber: String,
                type: { type: String, enum: ['compact', 'standard', 'large'], default: 'standard' },
                isOccupied: { type: Boolean, default: false }
            }
        ]
    },
    {
        timestamps: true,
    }
);

const ParkingLot = mongoose.model('ParkingLot', parkingLotSchema);

module.exports = ParkingLot;
