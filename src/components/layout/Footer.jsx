// shared/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-3xl font-bold text-white font-heading tracking-wider">
                            FLEX<span className="text-red-600">ZONE</span>
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            Unleash your potential with state-of-the-art equipment, expert trainers, and a community that motivates you.
                        </p>
                        <div className="flex gap-4 pt-2">
                            {/* Social Placeholders */}
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all duration-300">
                                <span className="font-bold">fb</span>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all duration-300">
                                <span className="font-bold">in</span>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all duration-300">
                                <span className="font-bold">tw</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/" className="hover:text-red-500 transition-colors flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/classes" className="hover:text-red-500 transition-colors flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    Classes
                                </Link>
                            </li>
                            <li>
                                <Link to="/memberships" className="hover:text-red-500 transition-colors flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    Memberships
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="hover:text-red-500 transition-colors flex items-center gap-2 group">
                                    <span className="w-1 h-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Support</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/contact" className="hover:text-red-500 transition-colors">Contact Us</Link>
                            </li>
                            <li>
                                <Link to="/faq" className="hover:text-red-500 transition-colors">FAQs</Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="hover:text-red-500 transition-colors">Privacy Policy</Link>
                            </li>
                            <li>
                                <Link to="/terms" className="hover:text-red-500 transition-colors">Terms of Service</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contact Us</h4>
                        <div className="space-y-4 text-sm">
                            <p className="flex items-start gap-3">
                                <span className="text-red-500 mt-1">📍</span>
                                <span>Tetulia, Panchagarh,<br />Bangladesh</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <span className="text-red-500">📞</span>
                                <span>+880 123 456 789</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <span className="text-red-500">✉️</span>
                                <span>info@flexzone.com</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} <span className="text-white font-bold">FlexZone</span>. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-600">
                        Designed for Fitness Enthusiasts
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
