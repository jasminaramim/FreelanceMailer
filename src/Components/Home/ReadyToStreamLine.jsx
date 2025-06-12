import React from 'react';
import ReadyToStrem from '../../assets/RedayToStearm.png';
const ReadyToStreamLine = () => {
    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 to-white overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-pink-500 mix-blend-multiply filter blur-xl animate-float"></div>
                <div className="absolute bottom-10 right-20 w-40 h-40 rounded-full bg-indigo-500 mix-blend-multiply filter blur-xl animate-float-delay"></div>
            </div>
            
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Section */}
                <div className="space-y-8 text-center lg:text-left">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-600">Streamline</span> Your Workflow?
                    </h2>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0">
                        Join FreelanceMailer.ai today and transform how you work. Our intelligent platform helps you save hours every week, so you can focus on what really matters - growing your business.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a 
                            href="#" 
                            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-indigo-600 text-white font-medium rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Get Started - It's Free
                        </a>
                        <a 
                            href="#" 
                            className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-all"
                        >
                            See How It Works
                        </a>
                    </div>
                    
                    {/* Trust indicators */}
                    <div className="pt-6 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((item) => (
                                <img 
                                    key={item}
                                    src={`https://randomuser.me/api/portraits/${item % 2 === 0 ? 'women' : 'men'}/${item}0.jpg`}
                                    alt="User"
                                    className="w-10 h-10 rounded-full border-2 border-white"
                                />
                            ))}
                        </div>
                        <div className="text-sm text-gray-500">
                            <p>Join <span className="font-semibold text-gray-700">10,000+</span> freelancers</p>
                            <p className="flex items-center">
                                <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                4.9/5 from 500+ reviews
                            </p>
                        </div>
                    </div>
                </div>

                {/* Image Section */}
                <div className="relative h-full flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-md">
                        {/* Main dashboard image */}
                        <img
                            src={ReadyToStrem}
                            alt="FreelanceMailer Dashboard"
                            className="w-full h-auto rounded-xl shadow-2xl border-8 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500"
                        />
                        
                        {/* Floating notification */}
                        <div className="absolute -bottom-2 -right-6 bg-white p-4 rounded-lg shadow-lg border border-gray-100 animate-float">
                            <div className="flex items-center">
                                <div className="p-2 bg-green-100 rounded-full mr-3">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">5 new clients</p>
                                    <p className="text-sm text-gray-500">This week</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Animation styles */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                .animate-float-delay {
                    animation: float 6s ease-in-out infinite 1s;
                }
            `}</style>
        </section>
    );
};

export default ReadyToStreamLine;