import React from 'react';
import { Link } from 'react-router-dom';

// --- Enhanced, More Visually Appealing Icons ---
const AIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PestIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.7 9.3l.065.055a2 2 0 010 2.828l-.065.055a2 2 0 01-2.828 0l-.065-.055a2 2 0 010-2.828l.065-.055a2 2 0 012.828 0zM16.3 9.3l.065.055a2 2 0 010 2.828l-.065.055a2 2 0 01-2.828 0l-.065-.055a2 2 0 010-2.828l.065-.055a2 2 0 012.828 0z" /></svg>;
const MarketIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const EcomIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;

const FeatureCard = ({ icon, title, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg transform hover:-translate-y-2 transition-transform duration-300 group">
        <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-green-600 group-hover:bg-emerald-500 transition-colors duration-300 mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{children}</p>
    </div>
);

const Home = () => {
    return (
        <div className="bg-gray-50">
            {/* --- Hero Section with Enhanced Background --- */}
            <div className="relative text-center py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-600 to-emerald-700 text-white overflow-hidden">
                <div className="absolute inset-0 bg-repeat bg-center animate-pan-bg" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"52\" height=\"26\" viewBox=\"0 0 52 26\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.04\"%3E%3Cpath d=\"M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z\" /%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
                <div className="relative z-10">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight animate-fade-in-down">
                        Welcome to <span className="block">Agroscope</span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-green-100 animate-fade-in-up animation-delay-300">
                        Your all-in-one digital companion for modern, profitable, and sustainable farming.
                    </p>
                    <div className="mt-8 flex justify-center space-x-4 animate-fade-in-up animation-delay-600">
                        <Link to="/signup" className="bg-white text-green-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-green-50 transition-transform transform hover:scale-105 shadow-lg">
                            Get Started
                        </Link>
                        <Link to="/login" className="bg-green-800 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-green-900 transition-transform transform hover:scale-105 shadow-lg">
                            Login
                        </Link>
                    </div>
                </div>
            </div>

            {/* --- Features Section --- */}
            <div className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-extrabold text-gray-900">Empowering Farmers with Technology</h2>
                        <p className="mt-4 text-lg text-gray-600">Everything you need, from sowing to selling, all in one place.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard icon={<AIcon />} title="AI AgroAdvisor">
                            Get personalized, end-to-end farming plans. Input your soil, budget, and location to receive an AI-generated strategy for maximizing profit.
                        </FeatureCard>
                        <FeatureCard icon={<PestIcon />} title="Pest & Disease Identifier">
                            Diagnose crop issues instantly. Upload a photo and describe the problem to get an accurate AI analysis and actionable solutions.
                        </FeatureCard>
                        <FeatureCard icon={<MarketIcon />} title="Live Market Rates">
                            Never get scammed again. Check real-time crop prices for your specific region and crop type to ensure you get a fair price for your hard work.
                        </FeatureCard>
                        <FeatureCard icon={<EcomIcon />} title="E-commerce Marketplace">
                            Buy and sell with ease. A dedicated platform for farmers to purchase supplies and for shopkeepers to list their products for sale.
                        </FeatureCard>
                    </div>
                </div>
            </div>

            {/* --- "How It Works" Section --- */}
            <div className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-extrabold text-gray-900">Get Started in 3 Simple Steps</h2>
                    <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
                        <div className="text-center">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-700 text-2xl font-bold mx-auto mb-4">1</div>
                            <h3 className="text-xl font-bold">Create Your Account</h3>
                            <p className="mt-2 text-gray-600">Sign up for free to unlock all the powerful tools and features.</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-700 text-2xl font-bold mx-auto mb-4">2</div>
                            <h3 className="text-xl font-bold">Use the AI Tools</h3>
                            <p className="mt-2 text-gray-600">Get advice from our AgroAdvisor and diagnose crop issues with the Pest Identifier.</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-700 text-2xl font-bold mx-auto mb-4">3</div>
                            <h3 className="text-xl font-bold">Grow & Sell</h3>
                            <p className="mt-2 text-gray-600">Use the marketplace to buy supplies and check live rates to sell your produce profitably.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Testimonials Section --- */}
            <div className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12">What Farmers Are Saying</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <p className="text-gray-600 italic">"The AgroAdvisor gave me a plan that increased my cotton yield by 20%. I never thought I could make such a profit. This app is a game-changer!"</p>
                            <p className="mt-4 font-bold text-gray-800">- Ramesh Patel, Gujarat</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <p className="text-gray-600 italic">"I used the Pest Identifier with a photo of my sick wheat plant. The AI diagnosis was spot on and saved my crop. Thank you, Agroscope!"</p>
                            <p className="mt-4 font-bold text-gray-800">- Sunita Pawar, Maharashtra</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Final Call to Action Section --- */}
            <div className="bg-green-700 py-20">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-extrabold text-white">Ready to Transform Your Farming?</h2>
                    <p className="mt-4 text-lg text-green-100">
                        Join thousands of farmers who are using Agroscope to make smarter decisions, increase their yields, and boost their income.
                    </p>
                    <div className="mt-8">
                        <Link to="/signup" className="bg-white text-green-700 font-bold py-4 px-10 rounded-full text-xl hover:bg-green-50 transition-transform transform hover:scale-105 inline-block shadow-lg hover:shadow-xl">
                            Sign Up for Free
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
