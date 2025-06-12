import React from 'react';
import { motion } from 'framer-motion';
import yourfreelance from '../../assets/trustesFreelance.png'; 

const SimplifyYourFreelance = () => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Section - Left Side */}
                <motion.div
                    className="space-y-6 text-center lg:text-left"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                        duration: 0.8,
                        type: "spring",
                        stiffness: 100
                    }}
                >
                    <motion.h1 
                        className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        Simplify Your <span className="text-pink-500">Freelance</span> Workflow
                    </motion.h1>
                    
                    <motion.p 
                        className="text-lg md:text-xl text-gray-600"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        Elevate your freelance business with our cutting-edge email generator and customizable templates designed to save you hours every week.
                    </motion.p>
                    
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <a 
                            href="#" 
                            className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        >
                            Try It Now - Free
                        </a>
                    </motion.div>

                    <motion.div 
                        className="flex flex-wrap gap-4 justify-center lg:justify-start mt-8"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="flex items-center">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map((item) => (
                                    <img 
                                        key={item}
                                        src={`https://randomuser.me/api/portraits/${item % 2 === 0 ? 'women' : 'men'}/${item}0.jpg`}
                                        alt="User"
                                        className="w-10 h-10 rounded-full border-2 border-white"
                                    />
                                ))}
                            </div>
                            <span className="ml-3 text-sm text-gray-600">500+ freelancers joined</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Image Section - Right Side */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                        duration: 0.8,
                        type: "spring",
                        stiffness: 100,
                        delay: 0.2
                    }}
                >
                    <div className="relative">
                        <motion.img
                            src={yourfreelance}
                            alt="FreelanceMailer Dashboard"
                            className="w-full h-auto rounded-xl  border-8 border-white"
                            initial={{ scale: 0.95 }}
                            whileInView={{ scale: 1 }}
                            transition={{ 
                                duration: 0.6,
                                delay: 0.4
                            }}
                            whileHover={{ 
                                rotate: 1,
                                scale: 1.02,
                                transition: { duration: 0.3 }
                            }}
                        />
                        <motion.div 
                            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg z-10"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="flex items-center">
                                <div className="bg-green-100 p-2 rounded-full mr-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">87% Success Rate</p>
                                    <p className="text-xs text-gray-500">Higher response rate</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SimplifyYourFreelance;