import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import MapView from '../components/MapView';
import AuthContext from '../context/AuthContext';

const SearchLots = () => {
    const [lots, setLots] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [location, setLocation] = useState('');
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchLots();
        if (user) {
            fetchVehicles();
        }

        // Auto-poll every 5 seconds for live updates
        const interval = setInterval(() => {
            fetchLots(location);
        }, 5000);

        return () => clearInterval(interval);
    }, [user, location]);

    const fetchLots = async (query = '') => {
        setIsRefreshing(true);
        try {
            const { data } = await axios.get(`http://localhost:5000/api/lots?location=${query}`);
            setLots(data);
            setLastUpdated(new Date());
        } catch (error) {
            console.error(error);
        } finally {
            setTimeout(() => setIsRefreshing(false), 500); // Small delay for visual effect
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

    const getRecommendation = (lot) => {
        if (!user || vehicles.length === 0 || !lot.slotCategories) return null;

        // Find if user has a vehicle that matches an available slot category
        for (const vehicle of vehicles) {
            if (lot.slotCategories[vehicle.size]?.available > 0) {
                return {
                    text: `Perfect for your ${vehicle.model}`,
                    size: vehicle.size
                };
            }
        }
        return null;
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchLots(location);
    };

    return (
        <div className="p-10">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Live Sync</p>
                        <p className="text-[10px] font-bold text-green-600">Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => fetchLots(location)}
                        disabled={isRefreshing}
                        className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 text-orange-600 hover:text-orange-700 disabled:opacity-50"
                    >
                        <motion.div
                            animate={{ rotate: isRefreshing ? 360 : 0 }}
                            transition={{ duration: 0.5, repeat: isRefreshing ? Infinity : 0, ease: "linear" }}
                        >
                            🔄
                        </motion.div>
                    </motion.button>
                    <h1 className="text-3xl font-bold">Find Parking</h1>
                </div>

                {/* View Toggle Buttons */}
                <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setViewMode('list')}
                        className={`px-4 py-2 rounded-md font-bold transition ${viewMode === 'list'
                            ? 'bg-orange-600 text-white shadow-md'
                            : 'bg-transparent text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        📋 List View
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setViewMode('map')}
                        className={`px-4 py-2 rounded-md font-bold transition ${viewMode === 'map'
                            ? 'bg-orange-600 text-white shadow-md'
                            : 'bg-transparent text-gray-700 hover:bg-gray-200'
                            }`}
                    >
                        🗺️ Map View
                    </motion.button>
                </div>
            </div>
            <motion.form
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSearch}
                className="mb-8 flex gap-2"
            >
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search by location..."
                    className="border p-3 rounded-lg w-full max-w-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-orange-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-700 transition shadow-md"
                >
                    Search
                </motion.button>
            </motion.form>

            {/* Conditional Rendering: List or Map */}
            {viewMode === 'list' ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {lots.map((lot, index) => {
                        const recommendation = getRecommendation(lot);
                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={lot._id}
                                className="border rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow bg-white relative"
                            >
                                <AnimatePresence>
                                    {recommendation && (
                                        <motion.div
                                            initial={{ x: 50, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            className="absolute top-4 right-0 bg-green-500 text-white px-3 py-1 rounded-l-full text-xs font-black shadow-lg z-10 flex items-center gap-1"
                                        >
                                            ✨ {recommendation.text}
                                        </motion.div>
                                    )}
                                    {lot.hasValet && (
                                        <div className="absolute top-14 right-0 bg-orange-600 text-white px-3 py-1 rounded-l-full text-[10px] font-black shadow-lg z-10 flex items-center gap-1 uppercase tracking-tighter">
                                            🎩 Valet Available
                                        </div>
                                    )}
                                </AnimatePresence>

                                {lot.image && <img src={lot.image} alt={lot.name} className="w-full h-48 object-cover" />}
                                <div className="p-4">
                                    <h2 className="text-xl font-bold text-gray-800">{lot.name}</h2>
                                    <p className="text-gray-600">{lot.location}</p>
                                    <p className="text-orange-600 font-bold mt-2 text-lg">
                                        {lot.slotCategories ? `Starts from ₹${lot.slotCategories.compact.price}/hr` : `₹${lot.pricePerHour}/hr`}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">{lot.availableSpots} spots available</p>
                                    <div className="flex gap-2 mt-2">
                                        {lot.slotCategories && (
                                            <>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${lot.slotCategories.compact.available > 0 ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'}`}>C: {lot.slotCategories.compact.available}</span>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${lot.slotCategories.standard.available > 0 ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>S: {lot.slotCategories.standard.available}</span>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${lot.slotCategories.large.available > 0 ? 'bg-purple-50 text-purple-600' : 'bg-gray-50 text-gray-400'}`}>L: {lot.slotCategories.large.available}</span>
                                            </>
                                        )}
                                    </div>
                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                        <Link to={`/lots/${lot._id}`} className="block text-center bg-orange-500 text-white mt-4 p-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-sm">
                                            View Details
                                        </Link>
                                    </motion.div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <MapView lots={lots} key={lots.length > 0 ? lots[0]._id : 'empty'} />
                </motion.div>
            )}
        </div>
    );
};

export default SearchLots;
