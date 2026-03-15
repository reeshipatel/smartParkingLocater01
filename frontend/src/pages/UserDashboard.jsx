import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const UserDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [showAddVehicle, setShowAddVehicle] = useState(false);
    const [newVehicle, setNewVehicle] = useState({
        vehicleType: 'Car',
        size: 'standard',
        model: '',
        numberNumber: ''
    });

    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            fetchBookings();
            fetchVehicles();
        }
    }, [user]);

    const fetchBookings = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/bookings/my', config);
            setBookings(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchVehicles = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/users/vehicles', config);
            setVehicles(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddVehicle = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post('http://localhost:5000/api/users/vehicles', newVehicle, config);
            setVehicles(data);
            setShowAddVehicle(false);
            setNewVehicle({ vehicleType: 'Car', size: 'standard', model: '', numberNumber: '' });
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Failed to add vehicle. Try logging out and back in.');
        }
    };

    const handleDeleteVehicle = async (id) => {
        if (!window.confirm('Are you sure you want to remove this vehicle?')) return;
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.delete(`http://localhost:5000/api/users/vehicles/${id}`, config);
            setVehicles(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 max-w-6xl mx-auto space-y-12"
        >
            {/* My Vehicles Section */}
            <section>
                <div className="flex justify-between items-center mb-6">
                    <motion.h1
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="text-3xl font-bold text-gray-800"
                    >
                        My Vehicles
                    </motion.h1>
                    <button
                        onClick={() => setShowAddVehicle(!showAddVehicle)}
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-700 transition flex items-center gap-2"
                    >
                        {showAddVehicle ? 'Close' : '+ Add Vehicle'}
                    </button>
                </div>

                {showAddVehicle && (
                    <motion.form
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleAddVehicle}
                        className="bg-white p-6 rounded-xl shadow-sm border mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
                    >
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Type</label>
                            <select
                                value={newVehicle.vehicleType}
                                onChange={(e) => setNewVehicle({ ...newVehicle, vehicleType: e.target.value })}
                                className="w-full border rounded-lg p-2 bg-gray-50"
                            >
                                <option>Car</option>
                                <option>Bike</option>
                                <option>SUV</option>
                                <option>Truck</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Size</label>
                            <select
                                value={newVehicle.size}
                                onChange={(e) => setNewVehicle({ ...newVehicle, size: e.target.value })}
                                className="w-full border rounded-lg p-2 bg-gray-50"
                            >
                                <option value="compact">Compact</option>
                                <option value="standard">Standard</option>
                                <option value="large">Large</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Model</label>
                            <input
                                type="text"
                                placeholder="e.g. Tesla Model 3"
                                value={newVehicle.model}
                                onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                                className="w-full border rounded-lg p-2 bg-gray-50"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Number</label>
                            <input
                                type="text"
                                placeholder="e.g. ABC-1234"
                                value={newVehicle.numberNumber}
                                onChange={(e) => setNewVehicle({ ...newVehicle, numberNumber: e.target.value })}
                                className="w-full border rounded-lg p-2 bg-gray-50"
                                required
                            />
                        </div>
                        <button type="submit" className="w-full bg-orange-600 text-white py-2 rounded-lg font-bold hover:bg-orange-700">
                            Save
                        </button>
                    </motion.form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vehicles.map((v, index) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            key={v._id}
                            className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition relative group"
                        >
                            <button
                                onClick={() => handleDeleteVehicle(v._id)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                                Remove
                            </button>
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                                    {v.vehicleType === 'Bike' ? '🏍️' : '🚗'}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{v.model}</h3>
                                    <p className="text-xs font-bold text-orange-600 uppercase tracking-tighter">{v.size}</p>
                                </div>
                            </div>
                            <p className="text-xl font-mono font-bold text-gray-600">{v.numberNumber}</p>
                        </motion.div>
                    ))}
                    {vehicles.length === 0 && !showAddVehicle && (
                        <div className="col-span-full py-12 text-center border-2 border-dashed rounded-xl text-gray-400">
                            No vehicles added yet. Add your first vehicle to speed up booking!
                        </div>
                    )}
                </div>
            </section>

            {/* My Bookings Section */}
            <section>
                <div className="flex items-center gap-4 mb-6">
                    <motion.h2
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="text-2xl font-bold text-gray-800"
                    >
                        Recent Bookings
                    </motion.h2>
                </div>
                {bookings.length === 0 ? (
                    <p className="text-gray-500 italic">No bookings found.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bookings.map((booking, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={booking._id}
                                className="border p-6 rounded-xl shadow-sm hover:shadow-md transition flex justify-between items-center bg-white"
                            >
                                <div>
                                    <h3 className="font-bold text-xl text-gray-800">{booking.lot.name}</h3>
                                    <p className="text-gray-500 font-medium">{booking.date} | {booking.startTime}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-bold uppercase">{booking.slotSize}</span>
                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-bold">{booking.vehicleNumber}</span>
                                        {booking.isValetRequested && (
                                            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded font-black uppercase flex items-center gap-1">🎩 Valet</span>
                                        )}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-orange-600 font-extrabold text-2xl mb-2">₹{booking.totalPrice}</p>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${booking.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                        {booking.status}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </motion.div>
    );
};

export default UserDashboard;
