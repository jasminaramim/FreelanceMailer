import React from 'react';
import YourFreelanceImg from '../../assets/yourFreelance.png'; // Adjust the path as necessary
const YourFreelance = () => {
    return (
        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Text Section */}
                <div className="space-y-6 text-center lg:text-left">
                    <h1 className="text-5xl font-bold text-gray-900">Unlock Your Freelance</h1>
                    <p className="text-gray-600 text-lg">
                        Discover how FreelanceMailer.ai can revolutionize your freelance business. Our intuitive email generator, customizable templates...
                    </p>
                    <a href="#" className="inline-block bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition-colors">
                        Start Now
                    </a>
                </div>

                {/* Image Section */}
                <div className="flex justify-center lg:justify-end">
                    <img
                        src={YourFreelanceImg} // Replace with your image URL
                        alt="FreelanceMailer Dashboard"
                        className="rounded-lg shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
};

export default YourFreelance;