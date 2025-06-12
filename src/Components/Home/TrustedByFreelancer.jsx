import React from 'react';
import { motion } from 'framer-motion';

const TrustedByFreelancer = () => {
    const freelancers = [
        {
            name: "Sarah Johnson",
            role: "Graphic Designer",
            quote: "This platform helped me triple my client base in just 3 months!",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80",
            delay: 0
        },
        {
            name: "Michael Chen",
            role: "Web Developer",
            quote: "The best freelance platform I've used in my 5-year career.",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80",
            delay: 0.1
        },
        {
            name: "Priya Patel",
            role: "Content Writer",
            quote: "Consistent high-quality projects and timely payments.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80",
            delay: 0.2
        },
        {
            name: "David Wilson",
            role: "Marketing Consultant",
            quote: "The community support here is unmatched in the industry.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80",
            delay: 0.3
        }
    ];

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-orange-50">
            <div className="max-w-7xl mx-auto">
                <motion.h2 
                    className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Trusted by <span className="text-orange-500">Freelancers</span> Worldwide
                </motion.h2>
                
                <motion.p 
                    className="text-xl text-center text-gray-600 max-w-3xl mx-auto mb-16"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Join thousands of professionals who've transformed their freelance careers
                </motion.p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {freelancers.map((freelancer, index) => (
                        <motion.div
                            key={index}
                            className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-200"
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ 
                                duration: 0.6, 
                                delay: freelancer.delay,
                                type: "spring",
                                stiffness: 100
                            }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="relative inline-block mb-4">
                                <img
                                    src={freelancer.image}
                                    alt={freelancer.name}
                                    className="rounded-full w-24 h-24 object-cover mx-auto border-4 border-white shadow-md"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{freelancer.name}</h3>
                            <p className="text-orange-500 font-medium mb-3">{freelancer.role}</p>
                            <p className="text-gray-600 italic">"{freelancer.quote}"</p>
                            <div className="mt-4 flex justify-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
                
                <motion.div 
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        Join Our Community
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default TrustedByFreelancer;