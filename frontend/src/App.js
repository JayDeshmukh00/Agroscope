import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import NewListing from './pages/NewListing';
import Profile from './pages/Profile';
import Chatbot from './pages/Chatbot';
import AgroAdvisor from './pages/AgroAdvisor'; // 1. IMPORT THE NEW PAGE
import PestIdentifier from './pages/PestIdentifier';
import { jwtDecode } from 'jwt-decode';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                // Check if the token has expired
                if (decodedToken.exp * 1000 > Date.now()) {
                    setIsAuthenticated(true);
                } else {
                    // Token is expired, remove it
                    localStorage.removeItem('token');
                }
            } catch (error) {
                // If token is invalid, remove it
                localStorage.removeItem('token');
            }
        }
        setIsLoading(false);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
    };

    // Show a loading indicator while checking for the token
    if (isLoading) {
        return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    }

    return (
        <Router>
            <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
                <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
                <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
                        <Route path="/signup" element={<Signup setIsAuthenticated={setIsAuthenticated} />} />
                        
                        {/* Protected Routes */}
                        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
                        <Route path="/marketplace" element={isAuthenticated ? <Marketplace /> : <Navigate to="/login" />} />
                        <Route path="/new-listing" element={isAuthenticated ? <NewListing /> : <Navigate to="/login" />} />
                        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
                        <Route path="/chatbot" element={isAuthenticated ? <Chatbot /> : <Navigate to="/login" />} />
                        {/* 2. ADD THE NEW ROUTE FOR AGROADVISOR */}
                        <Route path="/agro-advisor" element={isAuthenticated ? <AgroAdvisor /> : <Navigate to="/login" />} />
                        <Route path="/pest-identifier" element={isAuthenticated ? <PestIdentifier /> : <Navigate to="/login" />} />
                        {/* Add a fallback route for any unknown paths */}
                        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
