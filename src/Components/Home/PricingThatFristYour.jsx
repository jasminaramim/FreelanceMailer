import React from 'react';
import { motion } from 'framer-motion';
import pricingImg from '../../assets/pricingImg.png'; // Adjust the path as necessary

const PricingThatFitsYour = () => {
    const pricingTabs = [
        { id: 'basic', name: 'Basic', color: 'bg-gray-100 text-gray-800 hover:bg-gray-200' },
        { id: 'pro', name: 'Pro', color: 'bg-black text-white hover:bg-gray-800' },
        { id: 'enterprise', name: 'Enterprise', color: 'bg-gray-100 text-gray-800 hover:bg-gray-200' }
    ];

    const ctaButtons = [
        { id: 'get-started', text: 'Get Started', color: 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700' },
        { id: 'request-demo', text: 'Request Demo', color: 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-50' },
        { id: 'contact-us', text: 'Contact Us', color: 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700' }
    ];

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text and Pricing Section */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8 text-center lg:text-left"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Pricing That <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">Fits Your</span> Needs
                    </h2>
                    <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
                        Find the perfect FreelanceMailer.ai plan to elevate your freelance business. Choose from our flexible pricing options and unlock a world of features tailored to your unique needs.
                    </p>

                    {/* Pricing Tabs */}
                    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                        {pricingTabs.map((tab) => (
                            <motion.button
                                key={tab.id}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`${tab.color} px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-sm`}
                            >
                                {tab.name}
                            </motion.button>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center lg:justify-start">
                        {ctaButtons.map((button) => (
                            <motion.button
                                key={button.id}
                                whileHover={{ scale: 1.05, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                                whileTap={{ scale: 0.95 }}
                                className={`${button.color} px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 shadow-md`}
                            >
                                {button.text}
                            </motion.button>
                        ))}
                    </div>

                    {/* Features List */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mt-6">
                        {[
                            "✓ Unlimited email templates",
                            "✓ AI-powered suggestions",
                            "✓ Client management",
                            "✓ Priority support",
                            "✓ Custom branding",
                            "✓ Advanced analytics"
                        ].map((feature, index) => (
                            <motion.li 
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center text-gray-700"
                            >
                                <span className="mr-2 text-pink-500">{feature}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>

                {/* Image Section */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center lg:justify-end relative"
                >
                    <div className="relative">
                        <img
                            src={pricingImg}
                            alt="FreelanceMailer Dashboard"
                            className="rounded-xl shadow-2xl border-8 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500"
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="absolute -bottom-6 -right-6 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200"
                        >
                            <span className="font-bold text-pink-500">Most Popular</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PricingThatFitsYour;