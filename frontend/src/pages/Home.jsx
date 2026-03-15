// Smart Parking App
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1
    }
};

const Home = () => {
    return (
        <div className="min-h-screen bg-white overflow-hidden">
            {/* Hero Section */}
            <div className="relative bg-gray-900 overflow-hidden py-24 sm:py-32">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/assets/smart-parking-hero.png"
                        alt="Futuristic Smart Parking"
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/40 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="max-w-2xl lg:mx-0">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-block text-orange-500 font-bold tracking-wider uppercase text-sm mb-4"
                        >
                            Next-Gen Parking Management
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-4xl font-bold tracking-tight text-white sm:text-6xl"
                        >
                            Transform Your Assets with <span className="text-orange-600">Smart Technology</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="mt-6 text-lg leading-8 text-gray-300"
                        >
                            We lead the way in car park management. Our platform integrates parking, guidance, payment, and analytics into a single, modular ecosystem.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-10 flex items-center gap-x-6"
                        >
                            <Link
                                to="/search"
                                className="rounded-md bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 transition-all font-bold"
                            >
                                Find Parking
                            </Link>
                            <Link to="/register" className="text-sm font-semibold leading-6 text-white hover:text-orange-400 transition">
                                Explore Our System <span aria-hidden="true">→</span>
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Animated Car Decor */}
                <motion.div
                    animate={{ x: [0, 100, 0], y: [0, -10, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-10 right-20 text-4xl opacity-50 hidden lg:block"
                >
                    🚗
                </motion.div>
                <motion.div
                    animate={{ x: [0, -150, 0], y: [0, 5, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/4 right-1/3 text-4xl opacity-30 hidden lg:block"
                >
                    🚙
                </motion.div>
            </div>

            {/* Smart Technology Section */}
            <div className="py-24 sm:py-32 bg-gray-50">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-base font-semibold leading-7 text-orange-600 tracking-wide uppercase">Our Ecosystem</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Cutting-Edge Smart Components</p>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            Interchangeable modules designed to maximize revenue and streamline the motorist experience.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3"
                    >
                        {[
                            { title: 'ANPR Hub', desc: 'Market-leading Automatic Number Plate Recognition for touchless site specification.', icon: '📷' },
                            { title: 'IoT Bay Sensors', desc: 'Individually pick up usage of parking bays with wireless technology.', icon: '🛰️' },
                            { title: 'Mobile Patrols', desc: 'Highly trained patrols for bay enforcement and added security layers.', icon: '👮' },
                            { title: 'Smart Payment', desc: 'Best-in-class payment methods including Pay & Walk and Mobile Wallet.', icon: '💳' },
                            { title: 'Compliance CMS', desc: 'Efficiently manage parking compliance with out back-office system.', icon: '⚖️' },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                className="flex flex-col bg-white p-8 rounded-2xl shadow-sm border border-gray-100 ring-1 ring-gray-200 transition-all hover:shadow-md hover:ring-orange-200"
                            >
                                <div className="text-4xl mb-6 bg-orange-100 w-16 h-16 flex items-center justify-center rounded-xl">{feature.icon}</div>
                                <h3 className="text-lg font-bold leading-7 text-gray-900">{feature.title}</h3>
                                <p className="mt-4 flex-auto text-base leading-7 text-gray-600">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-orange-600 py-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
                        {[
                            { label: 'Bays Managed', value: '150,000+' },
                            { label: 'Cities Covered', value: '45+' },
                            { label: 'Uptime Guarantee', value: '99.9%' },
                        ].map((stat, idx) => (
                            <div key={idx} className="mx-auto flex max-w-xs flex-col gap-y-4">
                                <dt className="text-base leading-7 text-orange-100">{stat.label}</dt>
                                <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>

            {/* Sectors Section */}
            <div className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Sectors We Empower</h2>
                        <p className="mt-4 text-lg text-gray-600">Tailored parking solutions across multiple industries.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {['Retail & Malls', 'Healthcare', 'Corporate Offices', 'Public Transit'].map((sector, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="bg-gray-50 p-6 rounded-xl text-center border-t-4 border-orange-500 shadow-sm"
                            >
                                <span className="font-bold text-gray-800">{sector}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:px-16 pt-32">
                <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Ready to revolutionize your parking?
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
                    Join the thousands of site owners who have optimized their revenue and user satisfaction with Smart Parking.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link
                        to="/register"
                        className="rounded-md bg-white px-8 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white font-bold"
                    >
                        Register Your Site
                    </Link>
                    <Link to="/search" className="text-sm font-semibold leading-6 text-white hover:text-orange-400">
                        Book a Spot <span aria-hidden="true">→</span>
                    </Link>
                </div>
                <svg
                    viewBox="0 0 1024 1024"
                    className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
                    aria-hidden="true"
                >
                    <circle cx="512" cy="512" r="512" fill="url(#orange-gradient)" fillOpacity="0.7" />
                    <defs>
                        <radialGradient id="orange-gradient">
                            <stop stopColor="#EA580C" />
                            <stop offset="1" stopColor="#9A3412" />
                        </radialGradient>
                    </defs>
                </svg>
            </div>
        </div>
    );
};

export default Home;
