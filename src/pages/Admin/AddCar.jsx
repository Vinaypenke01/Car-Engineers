import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';

const AddCar = () => {
    const { addCar } = useCars();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        model: '',
        brand: '',
        year: new Date().getFullYear(),
        price: '',
        km: '',
        fuel: 'Petrol',
        transmission: 'Automatic',
        description: '',
        status: 'available'
    });
    const [images, setImages] = useState(Array(10).fill(null));

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (index, e) => {
        const file = e.target.files[0];
        const newImages = [...images];
        newImages[index] = file;
        setImages(newImages);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const uploadedImages = images.filter(img => img !== null);

        if (uploadedImages.length < 4) {
            alert("Please upload at least 4 images.");
            return;
        }

        const data = new FormData();
        for (const key in formData) {
            data.append(key, formData[key]);
        }
        uploadedImages.forEach((image) => {
            data.append('images', image);
        });

        try {
            await addCar(data);
            navigate('/admin/dashboard');
        } catch (error) {
            console.error("Failed to add car", error);
            alert("Failed to add car. Please try again.");
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Add New <span className="text-neonBlue">Car</span></h1>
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
                        <label className="block text-gray-400 mb-4">Images (Minimum 4 required, Maximum 10)</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (
                                <div key={index}>
                                    <label className="block text-sm text-gray-500 mb-1">
                                        Image {index + 1} {index < 4 && <span className="text-red-500">*</span>}
                                    </label>
                                    <input
                                        type="file"
                                        onChange={(e) => handleImageChange(index, e)}
                                        className="input-field"
                                        accept="image/*"
                                    />
                                    {images[index] && (
                                        <p className="text-xs text-green-500 mt-1">✓ {images[index].name}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-gray-500 mt-2">* First 4 images are mandatory</p>
                    </div>

                    <div className="flex gap-4">
                        <button type="submit" className="btn-primary flex-1">Add Car</button>
                        <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn-outline flex-1">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCar;
