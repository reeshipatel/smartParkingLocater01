import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const OwnerDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('stats'); // stats, lots, bookings
    const [stats, setStats] = useState({ totalBookings: 0, revenue: 0, totalLots: 0 });
    const [lots, setLots] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newLot, setNewLot] = useState({
        name: '', location: '', address: '', pricePerHour: 60, features: '', image: '',
        compactCount: 0, compactPrice: 40,
        standardCount: 0, standardPrice: 60,
        largeCount: 0, largePrice: 100,
        latitude: 20.5937, longitude: 78.9629,
        hasValet: false, valetPrice: 0
    });
    const [managingBaysLot, setManagingBaysLot] = useState(null);
    const [tempBays, setTempBays] = useState([]);

    useEffect(() => {
        if (!user || (!user.isOwner && !user.isAdmin)) {
            navigate('/');
        } else {
            fetchData();
        }
    }, [user, navigate]);

    const fetchData = async () => {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        try {
            const bookingsRes = await axios.get('http://localhost:5000/api/bookings/owner', config);
            const lotsRes = await axios.get('http://localhost:5000/api/lots/my', config);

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
        const totalSpots = Number(newLot.compactCount) + Number(newLot.standardCount) + Number(newLot.largeCount);

        try {
            await axios.post('http://localhost:5000/api/lots', {
                ...newLot,
                features: featuresArray,
                totalSpots,
                availableSpots: totalSpots
            }, config);
            setShowAddForm(false);
            fetchData();
            setNewLot({
                name: '', location: '', address: '', pricePerHour: 60, features: '', image: '',
                compactCount: 0, compactPrice: 40,
                standardCount: 0, standardPrice: 60,
                largeCount: 0, largePrice: 100,
                latitude: 20.5937, longitude: 78.9629,
                hasValet: false, valetPrice: 0
            });
        } catch (error) {
            console.error(error);
            alert('Failed to create lot');
        }
    };

    const handleUpdateBays = async (lotId) => {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        try {
            await axios.put(`http://localhost:5000/api/lots/${lotId}/bays`, { bays: tempBays }, config);
            setManagingBaysLot(null);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to update bays');
        }
    };

    const addTempBay = () => {
        const nextNum = tempBays.length + 1;
        setTempBays([...tempBays, { bayNumber: `B-${nextNum}`, type: 'standard', isOccupied: false }]);
    };

    const removeTempBay = (index) => {
        setTempBays(tempBays.filter((_, i) => i !== index));
    };

    const handleDeleteLot = async (id) => {
        if (!window.confirm('Are you sure you want to remove this parking space?')) return;
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        try {
            await axios.delete(`http://localhost:5000/api/lots/${id}`, config);
            fetchData();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 max-w-7xl mx-auto"
        >
            <div className="flex justify-between items-center mb-8">
                <motion.h1
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-4xl font-black text-gray-800 tracking-tight"
                >
                    Owner <span className="text-orange-600">Portal</span>
                </motion.h1>
                <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl">
                    {['stats', 'lots', 'bookings'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-lg font-bold transition text-sm uppercase tracking-wider ${activeTab === tab ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                >
                    {activeTab === 'stats' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Total Bookings</h3>
                                <p className="text-5xl font-black text-gray-800">{stats.totalBookings}</p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">My Earnings</h3>
                                <p className="text-5xl font-black text-green-600">₹{stats.revenue}</p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Listed Lots</h3>
                                <p className="text-5xl font-black text-orange-600">{stats.totalLots}</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'lots' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">Your Parking Spaces</h2>
                                <button
                                    onClick={() => setShowAddForm(!showAddForm)}
                                    className="bg-orange-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:bg-orange-700 transition"
                                >
                                    {showAddForm ? 'Cancel' : '+ Add New Space'}
                                </button>
                            </div>

                            {showAddForm && (
                                <motion.form
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    onSubmit={handleCreateLot}
                                    className="bg-white p-8 rounded-2xl shadow-lg border border-orange-100 mb-8 overflow-hidden"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Lot Name</label>
                                            <input type="text" placeholder="e.g. Skyline Parking" value={newLot.name} onChange={e => setNewLot({ ...newLot, name: e.target.value })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">City/Location</label>
                                            <input type="text" placeholder="e.g. Mumbai" value={newLot.location} onChange={e => setNewLot({ ...newLot, location: e.target.value })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Full Address</label>
                                            <input type="text" placeholder="Street name, Sector..." value={newLot.address} onChange={e => setNewLot({ ...newLot, address: e.target.value })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Compact Spots</label>
                                            <div className="flex gap-2">
                                                <input type="number" placeholder="Count" value={newLot.compactCount} onChange={e => setNewLot({ ...newLot, compactCount: Number(e.target.value) })} className="w-1/2 border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                                <input type="number" placeholder="Price" value={newLot.compactPrice} onChange={e => setNewLot({ ...newLot, compactPrice: Number(e.target.value) })} className="w-1/2 border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Standard Spots</label>
                                            <div className="flex gap-2">
                                                <input type="number" placeholder="Count" value={newLot.standardCount} onChange={e => setNewLot({ ...newLot, standardCount: Number(e.target.value) })} className="w-1/2 border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                                <input type="number" placeholder="Price" value={newLot.standardPrice} onChange={e => setNewLot({ ...newLot, standardPrice: Number(e.target.value) })} className="w-1/2 border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Large Spots</label>
                                            <div className="flex gap-2">
                                                <input type="number" placeholder="Count" value={newLot.largeCount} onChange={e => setNewLot({ ...newLot, largeCount: Number(e.target.value) })} className="w-1/2 border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                                <input type="number" placeholder="Price" value={newLot.largePrice} onChange={e => setNewLot({ ...newLot, largePrice: Number(e.target.value) })} className="w-1/2 border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Image URL</label>
                                            <input type="text" placeholder="https://..." value={newLot.image} onChange={e => setNewLot({ ...newLot, image: e.target.value })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Latitude</label>
                                            <input type="number" step="any" placeholder="e.g. 19.0760" value={newLot.latitude} onChange={e => setNewLot({ ...newLot, latitude: Number(e.target.value) })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Longitude</label>
                                            <input type="number" step="any" placeholder="e.g. 72.8777" value={newLot.longitude} onChange={e => setNewLot({ ...newLot, longitude: Number(e.target.value) })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" required />
                                        </div>
                                        <div className="md:col-span-2 space-y-1">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Features (Comma separated)</label>
                                            <input type="text" placeholder="CCTV, EV Charging, Security..." value={newLot.features} onChange={e => setNewLot({ ...newLot, features: e.target.value })} className="w-full border rounded-xl p-3 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" />
                                        </div>
                                        <div className="flex items-center gap-4 pt-6">
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" id="hasValet" checked={newLot.hasValet} onChange={e => setNewLot({ ...newLot, hasValet: e.target.checked })} className="w-5 h-5 accent-orange-600" />
                                                <label htmlFor="hasValet" className="text-sm font-bold text-gray-700">Valet Service</label>
                                            </div>
                                            {newLot.hasValet && (
                                                <input type="number" placeholder="Valet Price" value={newLot.valetPrice} onChange={e => setNewLot({ ...newLot, valetPrice: Number(e.target.value) })} className="border rounded-xl p-2 w-24 bg-gray-50 focus:ring-2 focus:ring-orange-500 outline-none" />
                                            )}
                                        </div>
                                    </div>
                                    <button type="submit" className="mt-8 w-full bg-green-600 text-white py-4 rounded-xl font-black text-lg shadow-lg hover:bg-green-700 transition">List Parking Space</button>
                                </motion.form>
                            )}

                            {managingBaysLot && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                                >
                                    <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl">
                                        <div className="flex justify-between items-center mb-6">
                                            <h2 className="text-2xl font-black text-gray-800">Manage Bays - <span className="text-orange-600">{managingBaysLot.name}</span></h2>
                                            <button onClick={() => setManagingBaysLot(null)} className="text-gray-400 hover:text-gray-600 font-bold text-xl">✕</button>
                                        </div>

                                        <div className="space-y-4 mb-8">
                                            {tempBays.map((bay, index) => (
                                                <div key={index} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border">
                                                    <div className="flex-1">
                                                        <label className="text-[10px] font-black text-gray-400 uppercase">Bay ID</label>
                                                        <input
                                                            type="text"
                                                            value={bay.bayNumber}
                                                            onChange={(e) => {
                                                                const newBays = [...tempBays];
                                                                newBays[index].bayNumber = e.target.value;
                                                                setTempBays(newBays);
                                                            }}
                                                            className="w-full bg-transparent font-bold text-gray-800 border-b border-gray-200 focus:border-orange-500 outline-none"
                                                        />
                                                    </div>
                                                    <div className="w-32">
                                                        <label className="text-[10px] font-black text-gray-400 uppercase">Type</label>
                                                        <select
                                                            value={bay.type}
                                                            onChange={(e) => {
                                                                const newBays = [...tempBays];
                                                                newBays[index].type = e.target.value;
                                                                setTempBays(newBays);
                                                            }}
                                                            className="w-full bg-transparent font-bold text-gray-800 outline-none"
                                                        >
                                                            <option value="compact">Compact</option>
                                                            <option value="standard">Standard</option>
                                                            <option value="large">Large</option>
                                                        </select>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const newBays = [...tempBays];
                                                            newBays[index].isOccupied = !newBays[index].isOccupied;
                                                            setTempBays(newBays);
                                                        }}
                                                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition ${bay.isOccupied ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}
                                                    >
                                                        <div className={`w-2 h-2 rounded-full ${bay.isOccupied ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
                                                        <span className={`text-[10px] font-black uppercase ${bay.isOccupied ? 'text-red-600' : 'text-green-600'}`}>
                                                            {bay.isOccupied ? 'Occupied' : 'Free'}
                                                        </span>
                                                    </button>
                                                    <button
                                                        onClick={() => removeTempBay(index)}
                                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            ))}

                                            <button
                                                onClick={addTempBay}
                                                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-bold hover:border-orange-300 hover:text-orange-500 transition"
                                            >
                                                + Add New Bay
                                            </button>
                                        </div>

                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => setManagingBaysLot(null)}
                                                className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition"
                                            >
                                                Discard
                                            </button>
                                            <button
                                                onClick={() => handleUpdateBays(managingBaysLot._id)}
                                                className="flex-[3] py-4 bg-orange-600 text-white rounded-2xl font-black text-lg shadow-lg hover:bg-orange-700 transition"
                                            >
                                                Save Bay Configuration
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {lots.map(lot => (
                                    <motion.div
                                        layout
                                        key={lot._id}
                                        className="bg-white rounded-2xl shadow-sm border overflow-hidden group hover:border-orange-200 transition"
                                    >
                                        <div className="h-40 bg-gray-200 relative overflow-hidden">
                                            {lot.image ? (
                                                <img src={lot.image} alt={lot.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                                            )}
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-black text-orange-600 shadow-sm">
                                                ₹{lot.pricePerHour}/hr
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-800">{lot.name}</h3>
                                                    <p className="text-sm text-gray-500 font-medium">{lot.location}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setManagingBaysLot(lot);
                                                            setTempBays(lot.bays || []);
                                                        }}
                                                        className="text-orange-600 hover:text-orange-700 font-bold text-xs uppercase p-2 hover:bg-orange-50 bg-orange-50 rounded-lg transition"
                                                    >
                                                        Manage Bays
                                                    </button>
                                                    <button onClick={() => handleDeleteLot(lot._id)} className="text-red-500 hover:text-red-700 font-bold text-xs uppercase p-2 hover:bg-red-50">Remove</button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4">
                                                <div className="flex-1 bg-gray-50 p-3 rounded-xl border">
                                                    <p className="text-[10px] font-black text-gray-400 uppercase">Available</p>
                                                    <p className="text-xl font-black text-gray-800">{lot.availableSpots} / {lot.totalSpots}</p>
                                                </div>
                                                <div className="flex-1 bg-gray-50 p-3 rounded-xl border">
                                                    <p className="text-[10px] font-black text-gray-400 uppercase">Status</p>
                                                    <p className="text-sm font-black text-green-600 uppercase mt-1">Active</p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                                {lots.length === 0 && !showAddForm && (
                                    <div className="col-span-full py-20 text-center border-2 border-dashed rounded-3xl text-gray-400">
                                        <p className="text-4xl mb-4">🏙️</p>
                                        <p className="font-bold">You haven't listed any parking spaces yet.</p>
                                        <button onClick={() => setShowAddForm(true)} className="mt-4 text-orange-600 font-black hover:underline">Start listing now</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-100 font-bold text-gray-500 text-xs uppercase tracking-widest">
                                        <th className="p-6">Customer</th>
                                        <th className="p-6">Parking Lot</th>
                                        <th className="p-6">Details</th>
                                        <th className="p-6">Vehicle</th>
                                        <th className="p-6">Bay</th>
                                        <th className="p-6 text-right">Status / Price</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {bookings.map(b => (
                                        <tr key={b._id} className="hover:bg-gray-50/50 transition">
                                            <td className="p-6">
                                                <p className="font-bold text-gray-800">{b.user?.name}</p>
                                                <p className="text-xs text-gray-500">{b.user?.email}</p>
                                            </td>
                                            <td className="p-6 font-bold text-gray-700">{b.lot?.name}</td>
                                            <td className="p-6">
                                                <p className="text-xs font-bold text-gray-800">{b.date}</p>
                                                <p className="text-[10px] text-gray-500">{b.startTime} ({b.duration} hrs)</p>
                                            </td>
                                            <td className="p-6">
                                                <p className="text-xs font-black text-orange-600 uppercase tracking-tighter">{b.slotSize}</p>
                                                <p className="text-[10px] font-bold text-gray-400">{b.vehicleNumber}</p>
                                            </td>
                                            <td className="p-6">
                                                <span className="px-3 py-1 bg-gray-100 rounded-full text-[10px] font-black text-gray-600 uppercase">
                                                    {b.bayNumber || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="p-6 text-right">
                                                <div className="flex flex-col items-end gap-2">
                                                    <p className="font-black text-gray-800 text-lg">₹{b.totalPrice}</p>
                                                    {b.status === 'active' ? (
                                                        <button
                                                            onClick={async () => {
                                                                if (!window.confirm('Mark this booking as completed and free the bay?')) return;
                                                                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                                                                try {
                                                                    await axios.put(`http://localhost:5000/api/bookings/${b._id}/status`, { status: 'completed' }, config);
                                                                    fetchData();
                                                                } catch (err) {
                                                                    console.error(err);
                                                                    alert('Failed to update status');
                                                                }
                                                            }}
                                                            className="text-[10px] font-black text-white bg-green-600 px-3 py-1 rounded-full uppercase hover:bg-green-700 transition"
                                                        >
                                                            Complete
                                                        </button>
                                                    ) : (
                                                        <span className={`text-[10px] font-black uppercase ${b.status === 'completed' ? 'text-green-600' : 'text-red-600'}`}>
                                                            {b.status}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {bookings.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="p-20 text-center text-gray-400 italic">No bookings yet for your spaces.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

export default OwnerDashboard;
