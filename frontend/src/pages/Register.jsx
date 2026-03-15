import { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [isOwner, setIsOwner] = useState(false);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await register(name, email, password, phone, isOwner);
        if (result.success) {
            navigate('/');
        } else {
            alert(result.error || 'Registration failed');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-160px)] bg-gray-50 py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100"
            >
                <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-800 tracking-tight">Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block mb-1 font-bold text-gray-700 text-sm uppercase">Full Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="John Doe" required />
                    </div>
                    <div className="mb-4">
                        <label className="block mb-1 font-bold text-gray-700 text-sm uppercase">Email Address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="john@example.com" required />
                    </div>
                    <div className="mb-4">
                        <label className="block mb-1 font-bold text-gray-700 text-sm uppercase">Phone Number</label>
                        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="1234567890" required />
                    </div>
                    <div className="mb-6">
                        <label className="block mb-1 font-bold text-gray-700 text-sm uppercase">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="••••••••" required />
                    </div>
                    <div className="mb-8 flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100">
                        <input
                            type="checkbox"
                            id="isOwner"
                            checked={isOwner}
                            onChange={(e) => setIsOwner(e.target.checked)}
                            className="w-5 h-5 accent-orange-600 rounded cursor-pointer"
                        />
                        <label htmlFor="isOwner" className="text-sm font-bold text-gray-700 cursor-pointer">
                            I want to list my own parking space (Owner)
                        </label>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-orange-600 text-white p-3 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg"
                    >
                        Register
                    </motion.button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600 font-medium">
                    Already have an account? <Link to="/login" className="text-orange-600 font-bold hover:underline">Login</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
