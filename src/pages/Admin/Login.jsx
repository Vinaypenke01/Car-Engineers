import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import api from '../../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useCars();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login/', { username: email, password });
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            login(); // Update context state - no parameters needed
            navigate('/admin/dashboard');
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="container mx-auto px-4 py-20 flex justify-center">
            <div className="glass-card p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-neonBlue">Admin Login</h2>
                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-400 mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input-field"
                            placeholder="admin@carengineers.com"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input-field"
                            placeholder="admin123"
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
