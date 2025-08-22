import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t mt-auto">
            <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} Agroscope. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
