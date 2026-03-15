import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('stats'); // stats, lots, bookings
    const [stats, setStats] = useState({ totalBookings: 0, revenue: 0, totalLots: 0 });
    const [lots, setLots] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [newLot, setNewLot] = useState({
        name: '', location: '', address: '', totalSpots: 10, availableSpots: 10, pricePerHour: 5, features: '', image: ''
    });

    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/');
        } else {
            fetchData();
        }
    }, [user, navigate]);

    const fetchData = async () => {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        try {
            const bookingsRes = await axios.get('http://localhost:5000/api/bookings', config);
            const lotsRes = await axios.get('http://localhost:5000/api/lots');

            setBookings(bookingsRes.data);
            setLots(lotsRes.data);

            const revenue = bookingsRes.data.reduce((acc, booking) => acc + booking.totalPrice, 0);
            setStats({
                totalBookings: bookingsRes.data.length,
                revenue,
                totalLots: lotsRes.data.length
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreateLot = async (e) => {
        e.preventDefault();
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const featuresArray = newLot.features.split(',').map(f => f.trim());
        try {
            await axios.post('http://localhost:5000/api/lots', { ...newLot, features: featuresArray }, config);
            alert('Lot created!');
            fetchData();
            setNewLot({ name: '', location: '', address: '', totalSpots: 10, availableSpots: 10, pricePerHour: 5, features: '', image: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to create lot');
        }
    };

    const handleDeleteLot = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        try {
            await axios.delete(`http://localhost:5000/api/lots/${id}`, config);
            fetchData();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10"
        >
            <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl font-bold mb-6 text-gray-800 border-b-2 border-orange-500 pb-2 inline-block"
            >
                Admin Dashboard
            </motion.h1>
            <div className="flex space-x-4 mb-8">
                <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('stats')}
                    className={`px-6 py-2 rounded-lg font-bold transition shadow-sm ${activeTab === 'stats' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                    Stats
                </motion.button>
                <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('lots')}
                    className={`px-6 py-2 rounded-lg font-bold transition shadow-sm ${activeTab === 'lots' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                    Manage Lots
                </motion.button>
                <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('bookings')}
                    className={`px-6 py-2 rounded-lg font-bold transition shadow-sm ${activeTab === 'bookings' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                    Bookings
                </motion.button>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >

                    {activeTab === 'stats' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded shadow text-center">
                                <h3 className="text-xl font-bold text-gray-500">Total Bookings</h3>
                                <p className="text-4xl font-bold">{stats.totalBookings}</p>
                            </div>
                            <div className="bg-white p-6 rounded shadow text-center">
                                <h3 className="text-xl font-bold text-gray-500">Total Revenue</h3>
                                <p className="text-4xl font-bold text-green-600">${stats.revenue}</p>
                            </div>
                            <div className="bg-white p-6 rounded shadow text-center">
                                <h3 className="text-xl font-bold text-gray-500">Active Lots</h3>
                                <p className="text-4xl font-bold">{stats.totalLots}</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'lots' && (
                        <div>
                            <form onSubmit={handleCreateLot} className="bg-white p-6 rounded shadow mb-8">
                                <h3 className="text-xl font-bold mb-4">Add New Lot</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="Name" value={newLot.name} onChange={e => setNewLot({ ...newLot, name: e.target.value })} className="border p-2 rounded" required />
                                    <input type="text" placeholder="Location" value={newLot.location} onChange={e => setNewLot({ ...newLot, location: e.target.value })} className="border p-2 rounded" required />
                                    <input type="text" placeholder="Address" value={newLot.address} onChange={e => setNewLot({ ...newLot, address: e.target.value })} className="border p-2 rounded" required />
                                    <input type="number" placeholder="Total Spots" value={newLot.totalSpots} onChange={e => setNewLot({ ...newLot, totalSpots: e.target.value })} className="border p-2 rounded" required />
                                    <input type="number" placeholder="Available Spots" value={newLot.availableSpots} onChange={e => setNewLot({ ...newLot, availableSpots: e.target.value })} className="border p-2 rounded" required />
                                    <input type="number" placeholder="Price/Hour" value={newLot.pricePerHour} onChange={e => setNewLot({ ...newLot, pricePerHour: e.target.value })} className="border p-2 rounded" required />
                                    <input type="text" placeholder="Features (comma separated)" value={newLot.features} onChange={e => setNewLot({ ...newLot, features: e.target.value })} className="border p-2 rounded" />
                                    <input type="text" placeholder="Image URL" value={newLot.image} onChange={e => setNewLot({ ...newLot, image: e.target.value })} className="border p-2 rounded" />
                                </div>
                                <button type="submit" className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Create Lot</button>
                            </form>

                            <div className="grid gap-4">
                                {lots.map(lot => (
                                    <div key={lot._id} className="border p-4 rounded flex justify-between items-center bg-white">
                                        <div>
                                            <h4 className="font-bold">{lot.name}</h4>
                                            <p>{lot.location}</p>
                                        </div>
                                        <button onClick={() => handleDeleteLot(lot._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="bg-white rounded shadow text-sm">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="p-3 border-b">User</th>
                                        <th className="p-3 border-b">Lot</th>
                                        <th className="p-3 border-b">Date</th>
                                        <th className="p-3 border-b">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map(b => (
                                        <tr key={b._id}>
                                            <td className="p-3 border-b">{b.user?.name}</td>
                                            <td className="p-3 border-b">{b.lot?.name}</td>
                                            <td className="p-3 border-b">{b.date}</td>
                                            <td className="p-3 border-b">₹{b.totalPrice}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

export default AdminDashboard;
