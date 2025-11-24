import React from 'react';
import { Link } from 'react-router-dom';

const CarCard = ({ car }) => {
    const imageUrl = car.uploaded_images?.[0]?.image
        ? `http://127.0.0.1:8000${car.uploaded_images[0].image}`
        : 'https://via.placeholder.com/400x300?text=No+Image';

    return (
        <div className="glass-card-light overflow-hidden group hover:shadow-glow transition-all duration-300 bg-white">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/50 shadow-sm">
                    <span className="text-primary font-bold">₹{car.price.toLocaleString()}</span>
                </div>
                {car.status === 'sold' && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                        <span className="text-4xl font-orbitron font-bold text-red-500 border-4 border-red-500 px-6 py-2 transform -rotate-12">SOLD</span>
                    </div>
                )}
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-2">{car.brand} {car.model}</h3>
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-textLight">
                    <div className="flex items-center">
                        <span className="mr-2">📅</span> {car.year}
                    </div>
                    <div className="flex items-center">
                        <span className="mr-2">🚀</span> {car.km.toLocaleString()} km
                    </div>
                    <div className="flex items-center">
                        <span className="mr-2">⛽</span> {car.fuel}
                    </div>
                    <div className="flex items-center">
                        <span className="mr-2">⚙️</span> {car.transmission}
                    </div>
                </div>

                <Link to={`/car/${car.id}`} className="block w-full">
                    <button className="w-full btn-outline group-hover:bg-primary group-hover:text-white">
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default CarCard;
