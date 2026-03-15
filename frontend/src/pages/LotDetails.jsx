import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const LotDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [lot, setLot] = useState(null);
    const [vehicles, setVehicles] = useState([]);
    const [selectedVehicleId, setSelectedVehicleId] = useState('');
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [vehicleType, setVehicleType] = useState('');
    const [slotSize, setSlotSize] = useState('standard');
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [duration, setDuration] = useState(1);
    const [error, setError] = useState('');
    const [isValetRequested, setIsValetRequested] = useState(false);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/lots/${id}`);
                setLot(data);
            } catch (err) {
                const message = err.response && err.response.data.message
                    ? err.response.data.message
                    : 'Failed to load lot details';
                setError(message);
            }
        };
        fetchDetails();
        if (user) {
            fetchVehicles();
        }
    }, [id, user]);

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

    const handleVehicleChange = (e) => {
        const vehicleId = e.target.value;
        setSelectedVehicleId(vehicleId);
        if (vehicleId === 'new') {
            setVehicleNumber('');
            setVehicleType('');
            setSlotSize('standard');
        } else {
            const vehicle = vehicles.find(v => v._id === vehicleId);
            if (vehicle) {
                setVehicleNumber(vehicle.numberNumber);
                setVehicleType(vehicle.vehicleType);
                setSlotSize(vehicle.size);
            }
        }
    };

    const getCurrentPrice = () => {
        if (!lot) return 0;
        if (lot.slotCategories && lot.slotCategories[slotSize]?.price) {
            return lot.slotCategories[slotSize].price;
        }
        return lot.pricePerHour;
    };

    const handleBooking = async (e) => {
        e.preventDefault();
        setError('');
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const currentPrice = getCurrentPrice();
            const valetCharge = isValetRequested ? (lot.valetPrice || 0) : 0;
            const totalPrice = (currentPrice * duration) + valetCharge;

            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post('http://localhost:5000/api/bookings', {
                lotId: id,
                date,
                startTime,
                duration,
                totalPrice,
                vehicleNumber,
                vehicleType,
                slotSize,
                isValetRequested
            }, config);

            navigate('/user-dashboard');
        } catch (error) {
            setError(error.response ? error.response.data.message : error.message);
        }
    };

    if (!lot && !error) return <div className="p-20 text-center font-bold text-orange-600 animate-pulse">Loading amazing parking spots...</div>;
    if (error && !lot) return <div className="p-20 text-center text-red-500 font-bold">{error}</div>;

    const availableBySize = lot.slotCategories ? lot.slotCategories[slotSize]?.available : lot.availableSpots;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 max-w-4xl mx-auto"
        >
            <div className="flex flex-col md:flex-row gap-8">
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="md:w-1/2"
                >
                    {lot.image ? (
                        <img src={lot.image} alt={lot.name} className="w-full rounded-2xl shadow-xl" />
                    ) : (
                        <div className="w-full h-64 bg-gray-300 rounded-2xl flex items-center justify-center">No Image</div>
                    )}

                    <div className="mt-8">
                        <h3 className="text-2xl font-bold mb-4">Features</h3>
                        <div className="flex flex-wrap gap-2">
                            {lot.features.map((feature, index) => (
                                <span key={index} className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold">{feature}</span>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="md:w-1/2"
                >
                    <h1 className="text-4xl font-bold mb-2 text-gray-800">{lot.name}</h1>
                    <p className="text-gray-600 mb-4">{lot.location} - {lot.address}</p>

                    <div className="bg-orange-50 p-6 rounded-xl mb-6 shadow-sm border border-orange-100">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Current Rate</p>
                                <p className="text-4xl font-black text-orange-700">₹{getCurrentPrice()}<span className="text-lg text-orange-400 font-bold">/hr</span></p>
                            </div>
                            <div className="text-right">
                                {lot.slotCategories ? (
                                    <div className="space-y-1">
                                        <p className={`text-xs font-bold px-2 py-0.5 rounded ${slotSize === 'compact' ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-600'}`}>C: ₹{lot.slotCategories.compact.price}/hr</p>
                                        <p className={`text-xs font-bold px-2 py-0.5 rounded ${slotSize === 'standard' ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-600'}`}>S: ₹{lot.slotCategories.standard.price}/hr</p>
                                        <p className={`text-xs font-bold px-2 py-0.5 rounded ${slotSize === 'large' ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-600'}`}>L: ₹{lot.slotCategories.large.price}/hr</p>
                                    </div>
                                ) : (
                                    <p className="text-gray-700 font-bold">{lot.availableSpots} spots available</p>
                                )}
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-orange-200 grid grid-cols-3 gap-2">
                            <div className="text-center">
                                <p className="text-[10px] font-black text-gray-400 uppercase">Compact</p>
                                <p className="font-bold text-gray-700">{lot.slotCategories?.compact.available || 0}</p>
                            </div>
                            <div className="text-center border-x border-orange-200">
                                <p className="text-[10px] font-black text-gray-400 uppercase">Standard</p>
                                <p className="font-bold text-gray-700">{lot.slotCategories?.standard.available || 0}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-black text-gray-400 uppercase">Large</p>
                                <p className="font-bold text-gray-700">{lot.slotCategories?.large.available || 0}</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleBooking} className="border p-6 rounded-2xl shadow-lg bg-white space-y-4">
                        <h3 className="text-xl font-extrabold mb-4 text-gray-800 border-b pb-2">Book Your Spot</h3>
                        {error && <p className="text-red-500 text-sm font-bold bg-red-50 p-2 rounded">{error}</p>}

                        {user && vehicles.length > 0 && (
                            <div className="bg-gray-50 p-3 rounded-lg border border-dashed border-gray-300">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Select Saved Vehicle</label>
                                <select
                                    className="w-full bg-transparent font-bold text-gray-700 outline-none"
                                    value={selectedVehicleId}
                                    onChange={handleVehicleChange}
                                >
                                    <option value="new">-- New Vehicle --</option>
                                    {vehicles.map(v => (
                                        <option key={v._id} value={v._id}>{v.model} ({v.numberNumber})</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Vehicle Type</label>
                                <input
                                    type="text"
                                    value={vehicleType}
                                    onChange={e => setVehicleType(e.target.value)}
                                    className="w-full border p-2 rounded-lg"
                                    placeholder="e.g. Car"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Slot Size</label>
                                <select
                                    value={slotSize}
                                    onChange={e => setSlotSize(e.target.value)}
                                    className="w-full border p-2 rounded-lg"
                                >
                                    <option value="compact">Compact</option>
                                    <option value="standard">Standard</option>
                                    <option value="large">Large</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Vehicle Number</label>
                            <input
                                type="text"
                                value={vehicleNumber}
                                onChange={e => setVehicleNumber(e.target.value)}
                                className="w-full border p-2 rounded-lg font-mono font-bold"
                                placeholder="ABC-1234"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Date</label>
                                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full border p-2 rounded-lg" required />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Start Time</label>
                                <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full border p-2 rounded-lg" required />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Duration (Hours)</label>
                            <input type="number" min="1" value={duration} onChange={e => setDuration(e.target.value)} className="w-full border p-2 rounded-lg" required />
                        </div>

                        {lot.hasValet && (
                            <div className={`p-4 rounded-xl border-2 transition shadow-sm flex justify-between items-center ${isValetRequested ? 'border-orange-500 bg-orange-50' : 'border-gray-100 bg-gray-50'}`}>
                                <div>
                                    <p className="text-sm font-black text-gray-800 uppercase tracking-tighter flex items-center gap-1">🎩 Valet Service</p>
                                    <p className="text-[10px] font-bold text-gray-400">Add professional valet for ₹{lot.valetPrice}</p>
                                </div>
                                <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setIsValetRequested(!isValetRequested)}
                                    className={`w-12 h-6 rounded-full p-1 transition-colors ${isValetRequested ? 'bg-orange-600' : 'bg-gray-300'}`}
                                >
                                    <motion.div
                                        animate={{ x: isValetRequested ? 24 : 0 }}
                                        className="w-4 h-4 bg-white rounded-full shadow-sm"
                                    />
                                </motion.button>
                            </div>
                        )}

                        <div className="bg-gray-100 p-4 rounded-xl flex justify-between items-center">
                            <span className="font-bold text-gray-500 uppercase text-xs">Total Amount</span>
                            <span className="font-black text-2xl text-orange-600">₹{(getCurrentPrice() * duration) + (isValetRequested ? (lot.valetPrice || 0) : 0)}</span>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full bg-orange-600 text-white p-4 rounded-xl font-black hover:bg-orange-700 disabled:opacity-50 transition shadow-xl uppercase tracking-widest"
                            disabled={availableBySize === 0}
                        >
                            {availableBySize > 0 ? 'Confirm Booking' : 'No Slots Available'}
                        </motion.button>
                    </form>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default LotDetails;
