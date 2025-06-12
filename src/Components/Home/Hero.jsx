import React from 'react';
import { motion } from 'framer-motion';
import HeroImg from '../../assets/HeroImg.png'; 

const Hero = () => {
    // Animation variants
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
    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10
            }
        }
    };

    const imageVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 60,
                duration: 0.8
            }
        }
    };

    return (
        <section className="bg-gradient-to-br from-orange-50 to-amber-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
            <motion.div 
                className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Text Section */}
                <div className="space-y-6 text-center lg:text-left">
                    <motion.p 
                        className="text-pink-600 font-medium text-sm tracking-wider"
                        variants={itemVariants}
                    >
                        FREELANCEMAILER
                    </motion.p>
                    
                    <motion.h1 
                        className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
                        variants={itemVariants}
                    >
                        Streamline your freelance workflow with our cutting-edge SaaS platform
                    </motion.h1>
                    
                    <motion.div variants={itemVariants}>
                        <motion.a 
                            href="#"
                            className="relative inline-block group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="absolute inset-0 border-2 border-pink-500 rounded-full transition-all duration-300 group-hover:border-pink-600"></span>
                            <span className="relative z-10 block bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 group-hover:from-pink-600 group-hover:to-orange-600">
                                Get Started
                            </span>
                            <span className="absolute inset-0 bg-white opacity-0 rounded-full scale-0 group-hover:scale-100 group-hover:opacity-10 transition-all duration-300"></span>
                        </motion.a>
                    </motion.div>
                </div>

                {/* Image Section */}
                <motion.div 
                    className="flex justify-center lg:justify-end"
                    variants={imageVariants}
                >
                    <motion.img
                        src={HeroImg}
                        alt="FreelanceMailer Dashboard"
                        className="max-w-full h-auto "
                        whileHover={{ 
                            rotate: 1,
                            scale: 1.02,
                            transition: { duration: 0.3 }
                        }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;