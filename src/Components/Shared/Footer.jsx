import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-white to-gray-50 pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
            <div className="max-w-5xl mx-auto">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            <div className="p-2 bg-indigo-600 rounded-lg">
                                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <span className="text-2xl font-bold text-gray-900">FreelanceMailer</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Empowering freelancers with smart email solutions to grow their business and save time.
                        </p>
                        <div className="flex space-x-4">
                            {['twitter', 'facebook', 'linkedin', 'github'].map((social) => (
                                <a 
                                    key={social} 
                                    href="#" 
                                    className="text-gray-400 hover:text-indigo-600 transition-colors duration-300"
                                    aria-label={social}
                                >
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d={`M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z`} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-2">
                            {['Home', 'Features', 'Pricing', 'Testimonials'].map((item) => (
                                <li key={item}>
                                    <a 
                                        href="#" 
                                        className="text-gray-500 hover:text-indigo-600 transition-colors duration-300 flex items-start"
                                    >
                                        <svg className="h-4 w-4 mt-1 mr-2 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 uppercase tracking-wider">Resources</h3>
                        <ul className="space-y-2">
                            {['Blog', 'Documentation', 'Guides', 'API Status'].map((item) => (
                                <li key={item}>
                                    <a 
                                        href="#" 
                                        className="text-gray-500 hover:text-indigo-600 transition-colors duration-300 flex items-start"
                                    >
                                        <svg className="h-4 w-4 mt-1 mr-2 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 uppercase tracking-wider">Stay Updated</h3>
                        <p className="text-gray-500 text-sm">
                            Subscribe to our newsletter for the latest updates and news.
                        </p>
                        <form className="space-y-3">
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-grow px-4 py-2 border border-r-0 border-gray-300 rounded-l-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-r-lg transition-colors duration-300"
                                >
                                    Subscribe
                                </button>
                            </div>
                            <p className="text-xs text-gray-400">
                                We respect your privacy. Unsubscribe at any time.
                            </p>
                        </form>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} FreelanceMailer, Inc. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">Terms of Service</a>
                        <a href="#" className="text-gray-400 hover:text-gray-500 text-sm">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;