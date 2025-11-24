import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const CreateAdmin = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        mobile_number: '',
        first_name: '',
        last_name: '',
        password: '',
        confirm_password: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (formData.password !== formData.confirm_password) {
            setError("Passwords do not match");
            return;
        }

        try {
            await api.post('/auth/create-admin/', formData);
            setSuccess("Admin created successfully!");
            setTimeout(() => navigate('/admin/dashboard'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || "Failed to create admin");
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Create New <span className="text-neonBlue">Admin</span></h1>
            <div className="glass-card p-8 max-w-2xl mx-auto">
                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                {success && <p className="text-green-500 mb-4 text-center">{success}</p>}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-400 mb-2">First Name</label>
                            <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} className="input-field" required />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Last Name</label>
                            <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} className="input-field" required />
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" required />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">Mobile Number</label>
                        <input type="tel" name="mobile_number" value={formData.mobile_number} onChange={handleChange} className="input-field" required />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} className="input-field" required />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">Confirm Password</label>
                        <input type="password" name="confirm_password" value={formData.confirm_password} onChange={handleChange} className="input-field" required />
                    </div>

                    <div className="flex gap-4">
                        <button type="submit" className="btn-primary flex-1">Create Admin</button>
                        <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn-outline flex-1">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateAdmin;
