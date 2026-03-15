const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const ParkingLot = require('./models/ParkingLot');
const Booking = require('./models/Booking');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Booking.deleteMany();
        await ParkingLot.deleteMany();
        await User.deleteMany();

        const users = [
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                phone: '1234567890',
                isAdmin: true
            },
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                phone: '0987654321',
                isAdmin: false
            }
        ];

        const createdUsers = await User.insertMany(users);
        const adminUser = createdUsers[0]._id;

        // Create an Owner user for testing
        const ownerUser = await User.create({
            name: 'Parking Owner',
            email: 'owner@example.com',
            password: 'password123',
            phone: '9876543210',
            isAdmin: false,
            isOwner: true
        });

        const sampleLots = [
            {
                name: 'DLF Cyber City Parking',
                location: 'Gurgaon',
                address: 'Building 10, DLF Cyber City, Sector 24',
                totalSpots: 500,
                availableSpots: 120,
                pricePerHour: 100,
                features: ['CCTV', 'Security Guard', 'Underground'],
                image: 'https://images.unsplash.com/photo-1590674899505-1c5c41951f89?auto=format&fit=crop&w=800&q=80',
                latitude: 28.4951,
                longitude: 77.0878,
                slotCategories: {
                    compact: { total: 100, available: 30, price: 60 },
                    standard: { total: 300, available: 70, price: 100 },
                    large: { total: 100, available: 20, price: 150 }
                },
                hasValet: true,
                valetPrice: 150,
                owner: ownerUser._id
            },
            {
                name: 'Palladium Mall Parking',
                location: 'Mumbai',
                address: 'High Street Phoenix, Lower Parel',
                totalSpots: 800,
                availableSpots: 45,
                pricePerHour: 80,
                features: ['EV Charging', 'Wide Spots', 'Premium Lounge'],
                image: 'https://images.unsplash.com/photo-1573348722427-f1d6d19baa02?auto=format&fit=crop&w=800&q=80',
                latitude: 19.0896,
                longitude: 72.8656,
                slotCategories: {
                    compact: { total: 200, available: 10, price: 50 },
                    standard: { total: 500, available: 25, price: 80 },
                    large: { total: 100, available: 10, price: 120 }
                },
                hasValet: true,
                valetPrice: 200,
                owner: ownerUser._id
            },
            {
                name: 'New Delhi Railway Station Parking',
                location: 'Delhi',
                address: 'Ajmeri Gate Side, NDLS',
                totalSpots: 300,
                availableSpots: 12,
                pricePerHour: 40,
                features: ['Digital Payment', 'Fast-track Exit', 'Safe & Secure'],
                image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
                latitude: 28.6431,
                longitude: 77.2197,
                slotCategories: {
                    compact: { total: 100, available: 5, price: 20 },
                    standard: { total: 150, available: 5, price: 40 },
                    large: { total: 50, available: 2, price: 60 }
                },
                hasValet: false,
                owner: ownerUser._id
            },
            {
                name: 'GIFT City Parking',
                location: 'Gandhinagar',
                address: 'Building 14A, GIFT City',
                totalSpots: 1000,
                availableSpots: 850,
                pricePerHour: 20,
                features: ['ANPR Integrated', 'EV Charging', 'Corporate Only'],
                image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80',
                latitude: 23.1645,
                longitude: 72.6369,
                slotCategories: {
                    compact: { total: 300, available: 250, price: 10 },
                    standard: { total: 500, available: 450, price: 20 },
                    large: { total: 200, available: 150, price: 30 }
                },
                hasValet: true,
                valetPrice: 50,
                owner: ownerUser._id
            },
            {
                name: 'AIIMS Hospital Parking',
                location: 'Delhi',
                address: 'Gate No. 1, AIIMS',
                totalSpots: 150,
                availableSpots: 5,
                pricePerHour: 30,
                features: ['Priority Access', 'CCTV Secured', 'Wheelchair Friendly'],
                image: 'https://images.unsplash.com/photo-1590674899505-1c5c41951f89?auto=format&fit=crop&w=800&q=80',
                latitude: 28.5672,
                longitude: 77.2100,
                slotCategories: {
                    compact: { total: 50, available: 2, price: 20 },
                    standard: { total: 80, available: 2, price: 30 },
                    large: { total: 20, available: 1, price: 50 }
                },
                hasValet: true,
                valetPrice: 100,
                owner: ownerUser._id
            },
            {
                name: 'Embassy Manyata Business Park',
                location: 'Bangalore',
                address: 'Outer Ring Road, Hebbal',
                totalSpots: 2000,
                availableSpots: 600,
                pricePerHour: 40,
                features: ['Shuttle Service', 'Tech Enabled', 'Multi-level'],
                image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
                latitude: 13.0475,
                longitude: 77.6210,
                slotCategories: {
                    compact: { total: 500, available: 150, price: 30 },
                    standard: { total: 1000, available: 350, price: 40 },
                    large: { total: 500, available: 100, price: 60 }
                },
                hasValet: true,
                valetPrice: 80,
                owner: ownerUser._id
            },
            {
                name: 'Phoenix Marketcity Parking',
                location: 'Pune',
                address: 'Viman Nagar, Pune',
                totalSpots: 1200,
                availableSpots: 350,
                pricePerHour: 60,
                features: ['Digital Valet', 'EV Charging', 'Wide Parking'],
                image: 'https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&w=800&q=80',
                latitude: 18.5622,
                longitude: 73.9167,
                slotCategories: {
                    compact: { total: 300, available: 100, price: 40 },
                    standard: { total: 700, available: 200, price: 60 },
                    large: { total: 200, available: 50, price: 90 }
                },
                hasValet: true,
                valetPrice: 150,
                owner: ownerUser._id
            },
            {
                name: 'CSMIA Terminal 2 Parking',
                location: 'Mumbai',
                address: 'T2, Sahar, Mumbai',
                totalSpots: 1500,
                availableSpots: 280,
                pricePerHour: 150,
                features: ['Fastag Enabled', 'Multi-level', 'Valet'],
                image: 'https://images.unsplash.com/photo-1590674899505-1c5c41951f89?auto=format&fit=crop&w=800&q=80',
                latitude: 19.0885,
                longitude: 72.8624,
                slotCategories: {
                    compact: { total: 400, available: 80, price: 100 },
                    standard: { total: 800, available: 150, price: 150 },
                    large: { total: 300, available: 50, price: 200 }
                },
                hasValet: true,
                valetPrice: 300,
                owner: ownerUser._id
            },
            {
                name: 'Howrah Railway Station Parking',
                location: 'Kolkata',
                address: 'Howrah Bridge Approach Road',
                totalSpots: 400,
                availableSpots: 50,
                pricePerHour: 30,
                features: ['24/7 Access', 'Security Gate', 'Near Platform 1'],
                image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
                latitude: 22.5830,
                longitude: 88.3415,
                slotCategories: {
                    compact: { total: 100, available: 15, price: 20 },
                    standard: { total: 250, available: 30, price: 30 },
                    large: { total: 50, available: 5, price: 50 }
                },
                hasValet: false,
                owner: ownerUser._id
            },
            {
                name: 'Sabarmati Riverfront Parking',
                location: 'Ahmedabad',
                address: 'Riverfront West, Ahmedabad',
                totalSpots: 600,
                availableSpots: 400,
                pricePerHour: 20,
                features: ['RFID Access', 'Open Air', 'Evening Special'],
                image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80',
                latitude: 23.0300,
                longitude: 72.5800,
                slotCategories: {
                    compact: { total: 150, available: 100, price: 15 },
                    standard: { total: 350, available: 250, price: 20 },
                    large: { total: 100, available: 50, price: 35 }
                },
                hasValet: true,
                valetPrice: 40,
                owner: ownerUser._id
            },
            {
                name: 'RGIA Airport Parking',
                location: 'Hyderabad',
                address: 'Shamshabad, Hyderabad',
                totalSpots: 1000,
                availableSpots: 450,
                pricePerHour: 120,
                features: ['Park & Fly', 'Safe & Secure', 'Pre-booking available'],
                image: 'https://images.unsplash.com/photo-1542314831-70f993f35031?auto=format&fit=crop&w=800&q=80',
                latitude: 17.2403,
                longitude: 78.4294,
                slotCategories: {
                    compact: { total: 200, available: 100, price: 80 },
                    standard: { total: 600, available: 300, price: 120 },
                    large: { total: 200, available: 50, price: 180 }
                },
                hasValet: true,
                valetPrice: 250,
                owner: ownerUser._id
            }
        ];

        await ParkingLot.insertMany(sampleLots);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Booking.deleteMany();
        await ParkingLot.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
