import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ isAuthenticated, onLogout }) => {
    const navigate = useNavigate();

    const handleLogoutClick = () => {
        onLogout();
        navigate('/');
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
                <Link to={isAuthenticated ? "/dashboard" : "/"} className="text-2xl font-bold text-green-600">
                    Agroscope
                </Link>
                <div>
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
                             <Link to="/agro-advisor" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">AgroAdvisor</Link>
                              <Link to="/pest-identifier" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Pest Identifier</Link>
                            <Link to="/marketplace" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Marketplace</Link>
                            <Link to="/chatbot" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Chatbot</Link>
                            <Link to="/profile" className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Profile</Link>
                           
                            <button onClick={handleLogoutClick} className="ml-4 bg-red-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-600">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="bg-green-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-600">
                                Login
                            </Link>
                            <Link to="/signup" className="ml-2 text-gray-600 hover:text-green-600 px-4 py-2 rounded-md text-sm font-medium">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
