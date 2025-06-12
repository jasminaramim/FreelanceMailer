import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiHome, FiInfo, FiZap, FiDollarSign, FiMail } from 'react-icons/fi';
import { RiContactsBookFill } from 'react-icons/ri';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-gradient-to-r from-orange-50 to-amber-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 mr-2">
                            <RiContactsBookFill className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                            FreelanceMailer
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden sm:flex sm:space-x-6 items-center">
                        <NavLink 
                            to="/" 
                            className={({ isActive }) => 
                                `flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive 
                                    ? 'text-pink-600 font-medium' 
                                    : 'text-gray-600 hover:text-pink-500 hover:bg-pink-50'}`
                        }>
                            <FiHome className="mr-1" />
                            Home
                        </NavLink>
                        <NavLink 
                            to="/about" 
                            className={({ isActive }) => 
                                `flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive 
                                    ? 'text-pink-600 font-medium' 
                                    : 'text-gray-600 hover:text-pink-500 hover:bg-pink-50'}`
                        }>
                            <FiInfo className="mr-1" />
                            About
                        </NavLink>
                        <NavLink 
                            to="/features" 
                            className={({ isActive }) => 
                                `flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive 
                                    ? 'text-pink-600 font-medium' 
                                    : 'text-gray-600 hover:text-pink-500 hover:bg-pink-50'}`
                        }>
                            <FiZap className="mr-1" />
                            Features
                        </NavLink>
                        <NavLink 
                            to="/pricing" 
                            className={({ isActive }) => 
                                `flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${isActive 
                                    ? 'text-pink-600 font-medium' 
                                    : 'text-gray-600 hover:text-pink-500 hover:bg-pink-50'}`
                        }>
                            <FiDollarSign className="mr-1" />
                            Pricing
                        </NavLink>
                        <NavLink 
                            to="/contact" 
                            className={({ isActive }) => 
                                `flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md hover:shadow-lg transition-all duration-300 ${isActive 
                                    ? 'from-pink-600 to-orange-600' 
                                    : 'hover:from-pink-600 hover:to-orange-600'}`
                        }>
                            <FiMail className="mr-1" />
                            Contact
                        </NavLink>
                    </div>

                    {/* Mobile menu button */}
                    <div className="sm:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-pink-600 hover:bg-pink-50 focus:outline-none transition-colors duration-300"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMobileMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="sm:hidden bg-white shadow-xl rounded-lg mx-4 mt-2 overflow-hidden">
                    <div className="pt-2 pb-3 space-y-1">
                        <NavLink
                            to="/"
                            className={({ isActive }) => 
                                `flex items-center px-4 py-3 ${isActive 
                                    ? 'bg-pink-50 text-pink-600' 
                                    : 'text-gray-600 hover:bg-pink-50 hover:text-pink-500'}`
                            }
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <FiHome className="mr-3" />
                            Home
                        </NavLink>
                        <NavLink
                            to="/about"
                            className={({ isActive }) => 
                                `flex items-center px-4 py-3 ${isActive 
                                    ? 'bg-pink-50 text-pink-600' 
                                    : 'text-gray-600 hover:bg-pink-50 hover:text-pink-500'}`
                            }
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <FiInfo className="mr-3" />
                            About
                        </NavLink>
                        <NavLink
                            to="/features"
                            className={({ isActive }) => 
                                `flex items-center px-4 py-3 ${isActive 
                                    ? 'bg-pink-50 text-pink-600' 
                                    : 'text-gray-600 hover:bg-pink-50 hover:text-pink-500'}`
                            }
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <FiZap className="mr-3" />
                            Features
                        </NavLink>
                        <NavLink
                            to="/pricing"
                            className={({ isActive }) => 
                                `flex items-center px-4 py-3 ${isActive 
                                    ? 'bg-pink-50 text-pink-600' 
                                    : 'text-gray-600 hover:bg-pink-50 hover:text-pink-500'}`
                            }
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <FiDollarSign className="mr-3" />
                            Pricing
                        </NavLink>
                        <NavLink
                            to="/contact"
                            className={({ isActive }) => 
                                `flex items-center justify-center px-4 py-3 mx-4 my-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md ${isActive 
                                    ? 'from-pink-600 to-orange-600' 
                                    : 'hover:from-pink-600 hover:to-orange-600'}`
                            }
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <FiMail className="mr-2" />
                            Contact
                        </NavLink>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;