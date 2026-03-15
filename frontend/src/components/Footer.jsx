import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">Smart Parking</h3>
                    <p className="text-gray-400">Making parking effortless and time-saving for everyone.</p>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/search" className="hover:text-white">Find Parking</Link></li>
                        <li><Link to="/login" className="hover:text-white">Login</Link></li>
                        <li><Link to="/register" className="hover:text-white">Register</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Contact</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li>support@smartparking.com</li>
                        <li>+1 (555) 123-4567</li>
                        <li>123 Parking Ave, City</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Newsletter</h4>
                    <div className="flex">
                        <input type="email" placeholder="Email" className="p-2 rounded-l w-full text-black" />
                        <button className="bg-orange-600 px-4 rounded-r hover:bg-orange-700">Subscribe</button>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} Smart Parking System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
