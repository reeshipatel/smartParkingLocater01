import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center"
                    >
                        <Link to="/" className="flex-shrink-0 flex items-center group">
                            <span className="text-2xl font-extrabold text-orange-600 tracking-tighter group-hover:text-orange-700 transition-colors">Smart<span className="text-gray-900">Parking</span></span>
                        </Link>
                        <div className="hidden md:ml-6 md:flex md:space-x-8">
                            <Link to="/" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-orange-500 text-sm font-medium transition-all hover:text-orange-600">
                                Home
                            </Link>
                            <Link to="/search" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-orange-500 text-sm font-medium transition-all hover:text-orange-600">
                                Find Parking
                            </Link>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center space-x-4"
                    >
                        {user ? (
                            <>
                                <span className="text-gray-700 text-sm hidden md:block">Hi, <strong className="text-orange-600">{user.name}</strong></span>
                                <Link to="/my-bookings" className="text-gray-900 hover:text-orange-600 text-sm font-medium transition-colors">My Bookings</Link>
                                {(user.isOwner || user.isAdmin) && (
                                    <Link to="/owner" className="bg-orange-600 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-orange-700 transition shadow-sm">
                                        Owner Portal
                                    </Link>
                                )}
                                {user.isAdmin && <Link to="/admin" className="text-orange-600 hover:text-orange-800 text-sm font-medium font-bold uppercase tracking-tighter">Admin</Link>}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={logout}
                                    className="bg-gray-100 text-gray-800 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition shadow-sm"
                                >
                                    Logout
                                </motion.button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    Login
                                </Link>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link to="/register" className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 shadow-sm transition inline-block">
                                        Register
                                    </Link>
                                </motion.div>
                            </>
                        )}
                    </motion.div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
