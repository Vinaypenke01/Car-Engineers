import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCars } from '../../context/CarContext';

const EditCar = () => {
    const { id } = useParams();
    const { cars, updateCar } = useCars();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        model: '',
        brand: '',
        year: '',
        price: '',
        km: '',
        fuel: '',
        transmission: '',
        description: '',
        images: '',
        status: ''
    });

    useEffect(() => {
        const car = cars.find(c => c.id === parseInt(id));
        if (car) {
            setFormData({
                ...car,
                images: car.images.join(', ')
            });
        } else {
            navigate('/admin/dashboard');
        }
    }, [id, cars, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const carData = {
            ...formData,
            price: Number(formData.price),
            km: Number(formData.km),
            year: Number(formData.year),
            images: formData.images.split(',').map(url => url.trim()).filter(url => url !== '')
        };

        updateCar(parseInt(id), carData);
        navigate('/admin/dashboard');
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Edit <span className="text-neonBlue">Car</span></h1>
            <div className="glass-card p-8 max-w-3xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-400 mb-2">Brand</label>
                            <select name="brand" value={formData.brand} onChange={handleChange} className="input-field" required>
                                <option value="">Select Brand</option>
                                <option value="Audi">Audi</option>
                                <option value="BMW">BMW</option>
                                <option value="Mercedes-Benz">Mercedes-Benz</option>
                                <option value="Porsche">Porsche</option>
                                <option value="Tesla">Tesla</option>
                                <option value="Lamborghini">Lamborghini</option>
                                <option value="Ferrari">Ferrari</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Model</label>
                            <input type="text" name="model" value={formData.model} onChange={handleChange} className="input-field" required />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Year</label>
                            <input type="number" name="year" value={formData.year} onChange={handleChange} className="input-field" required />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Price (₹)</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} className="input-field" required />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Kilometers</label>
                            <input type="number" name="km" value={formData.km} onChange={handleChange} className="input-field" required />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Fuel Type</label>
                            <select name="fuel" value={formData.fuel} onChange={handleChange} className="input-field">
                                <option value="Petrol">Petrol</option>
                                <option value="Diesel">Diesel</option>
                                <option value="Electric">Electric</option>
                                <option value="Hybrid">Hybrid</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Transmission</label>
                            <select name="transmission" value={formData.transmission} onChange={handleChange} className="input-field">
                                <option value="Automatic">Automatic</option>
                                <option value="Manual">Manual</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="input-field">
                                <option value="available">Available</option>
                                <option value="sold">Sold</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} className="input-field h-32" required></textarea>
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-2">Image URLs (comma separated)</label>
                        <textarea
                            name="images"
                            value={formData.images}
                            onChange={handleChange}
                            className="input-field h-32"
                        ></textarea>
                    </div>

                    <div className="flex gap-4">
                        <button type="submit" className="btn-primary flex-1">Update Car</button>
                        <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn-outline flex-1">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditCar;
