import React from 'react';
import HeroImg from '../../assets/HeroImg.png'; // Adjust the path as necessary
const Hero = () => {
    return (
        <section className="bg-orange-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Text Section */}
                <div className="space-y-6 text-center lg:text-left">
                    <p className="text-gray-600 text-sm">FREELANCEMAILER</p>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Streamline your freelance workflow with our cutting-edge SaaS platform
                    </h1>
                    <a href="#" className="inline-block bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition-colors">
                        Get Started
                    </a>
                </div>

                {/* Image Section */}
                <div className="flex justify-center lg:justify-end">
                    <img
                        src={HeroImg}
                        alt="FreelanceMailer Dashboard"
                        className=""
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;