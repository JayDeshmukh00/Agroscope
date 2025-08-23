import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
    const [formData, setFormData] = useState({ name: '', email: '', location: '' });
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'x-auth-token': token } };
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/profile`, config);
                setFormData(res.data);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setSuccess('');
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            const body = { name: formData.name, location: formData.location };
            await axios.put(`${process.env.REACT_APP_API_URL}/api/profile`, body, config);
            setSuccess('Profile updated successfully!');
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div>Loading Profile...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Your Profile</h2>
            {success && <p className="text-green-600 bg-green-100 p-3 rounded-md mb-4">{success}</p>}
            <form onSubmit={onSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={onChange} required className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Email (cannot be changed)</label>
                    <input type="email" name="email" value={formData.email} disabled className="w-full p-2 border rounded bg-gray-100" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700">Default Location</label>
                    <input type="text" name="location" value={formData.location} onChange={onChange} required className="w-full p-2 border rounded" />
                </div>
                <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700">Update Profile</button>
            </form>
        </div>
    );
};

export default Profile;
