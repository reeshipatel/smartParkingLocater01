import { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isOwnerLogin, setIsOwnerLogin] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        if (result.success) {
            if (isOwnerLogin) {
                // If they checked the box, we should really check if they ARE an owner
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                if (userInfo && (userInfo.isOwner || userInfo.isAdmin)) {
                    navigate('/owner');
                } else {
                    alert('You do not have owner privileges. Logging you in as a customer.');
                    navigate('/');
                }
            } else {
                navigate('/');
            }
        } else {
            alert(result.error || 'Invalid credentials');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-160px)] bg-gray-50 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100"
            >
                <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-800">Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block mb-1 font-bold text-gray-700 text-sm uppercase tracking-wide">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block mb-1 font-bold text-gray-700 text-sm uppercase tracking-wide">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <div className="mb-8 flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100">
                        <input
                            type="checkbox"
                            id="isOwnerLogin"
                            checked={isOwnerLogin}
                            onChange={(e) => setIsOwnerLogin(e.target.checked)}
                            className="w-5 h-5 accent-orange-600 rounded cursor-pointer"
                        />
                        <label htmlFor="isOwnerLogin" className="text-sm font-bold text-gray-700 cursor-pointer">
                            Login as Parking Owner
                        </label>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-orange-600 text-white p-3 rounded-xl font-bold hover:bg-orange-700 transition duration-200 shadow-lg"
                    >
                        Sign In
                    </motion.button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600 font-medium">
                    Don't have an account? <Link to="/register" className="text-orange-600 font-bold hover:underline">Sign Up</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
