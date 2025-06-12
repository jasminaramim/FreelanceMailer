import React from 'react';
import { motion } from 'framer-motion';
import YourFreelanceImg from '../../assets/yourFreelance.png';

const YourFreelance = () => {
    
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                when: "beforeChildren"
            }
        }
    };

    const textVariants = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.2, 0.65, 0.3, 0.9]
            }
        }
    };

    const imageVariants = {
        hidden: { x: 60, opacity: 0, rotate: 1 },
        visible: {
            x: 0,
            opacity: 1,
            rotate: 0,
            transition: {
                duration: 0.8,
                ease: [0.2, 0.65, 0.3, 0.9]
            }
        }
    };

    const buttonVariants = {
        hidden: { scale: 0.9, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                delay: 0.4,
                duration: 0.6,
                type: "spring",
                stiffness: 200
            }
        },
        hover: {
            scale: 1.05,
            transition: { duration: 0.2 }
        },
        tap: {
            scale: 0.98
        }
    };

    return (
        <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
            <motion.div 
                className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-100px 0px -100px 0px" }}
                variants={containerVariants}
            >
                {/* Text Section */}
                <div className="space-y-8 text-center lg:text-left">
                    <motion.h1 
                        className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight"
                        variants={textVariants}
                    >
                        Unlock Your Freelance
                    </motion.h1>
                    
                    <motion.p 
                        className="text-gray-600 text-lg sm:text-xl"
                        variants={textVariants}
                    >
                        Discover how FreelanceMailer.ai can revolutionize your freelance business. Our intuitive email generator, customizable templates...
                    </motion.p>
                    
                    <motion.div
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                    >
                        <a 
                            href="#"
                            className="relative inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full text-white font-medium text-sm sm:text-base tracking-wide shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            Start Now
                            <motion.span 
                                className="absolute left-0 bottom-0 w-full h-0.5 bg-white opacity-80"
                                initial={{ scaleX: 0 }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </a>
                    </motion.div>
                </div>

                {/* Image Section */}
                <motion.div 
                    className="flex justify-center lg:justify-end"
                    variants={imageVariants}
                >
                    <motion.img
                        src={YourFreelanceImg}
                        alt="FreelanceMailer Dashboard"
                        className="rounded-xl shadow-2xl w-full max-w-lg border-4 border-white"
                        whileHover={{ 
                            y: -8,
                            transition: { duration: 0.3 }
                        }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default YourFreelance;