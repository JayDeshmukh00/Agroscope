import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const NewListing = () => {
    const [formData, setFormData] = useState({ title: '', price: '', type: 'sell', location: '' });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Pre-fill location from user's profile
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'x-auth-token': token } };
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/profile`, config);
                setFormData(prev => ({ ...prev, location: res.data.location }));
            } catch (err) {
                console.error("Could not fetch profile");
            }
        };
        fetchProfile();
    }, []);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            await axios.post(`${process.env.REACT_APP_API_URL}/api/marketplace`, formData, config);
            navigate('/marketplace');
        } catch (err) {
            setError('Could not create listing. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Create a New Listing</h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <form onSubmit={onSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Listing Type</label>
                    <select name="type" value={formData.type} onChange={onChange} className="w-full p-2 border rounded">
                        <option value="sell">I want to Sell</option>
                        <option value="buy">I want to Buy</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Title</label>
                    <input type="text" name="title" value={formData.title} onChange={onChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Price (per Quintal)</label>
                    <input type="text" name="price" value={formData.price} onChange={onChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700">Location</label>
                    <input type="text" name="location" value={formData.location} onChange={onChange} required className="w-full p-2 border rounded" />
                </div>
                <button type="submit" disabled={submitting} className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400">
                    {submitting ? 'Submitting...' : 'Create Listing'}
                </button>
            </form>
        </div>
    );
};

export default NewListing;
