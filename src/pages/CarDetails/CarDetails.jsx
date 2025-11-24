import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import ImageGallery from '../../components/ImageGallery';
import CarCard from '../../components/CarCard';

const CarDetails = () => {
    const { id } = useParams();
    const { cars } = useCars();
    const car = cars.find(c => c.id === parseInt(id));

    if (!car) {
        return <div className="text-center py-20 text-2xl">Car not found</div>;
    }

    // Similar cars logic: Price within 10% range, excluding current car
    const similarCars = cars.filter(c =>
        c.id !== car.id &&
        c.status === 'available' &&
        c.price >= car.price * 0.9 &&
        c.price <= car.price * 1.1
    ).slice(0, 3);

    // Transform uploaded_images to URL array for ImageGallery
    const imageUrls = car.uploaded_images?.map(img => `http://127.0.0.1:8000${img.image}`) || [];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                {/* Left Column: Gallery */}
                <div>
                    <ImageGallery images={imageUrls} />
                </div>

                {/* Right Column: Details */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2">{car.brand} <span className="text-neonBlue">{car.model}</span></h1>
                        <p className="text-3xl font-bold text-white">₹{car.price.toLocaleString()}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-4 text-center">
                            <span className="block text-gray-400 text-sm">Year</span>
                            <span className="text-xl font-bold">{car.year}</span>
                        </div>
                        <div className="glass-card p-4 text-center">
                            <span className="block text-gray-400 text-sm">Mileage</span>
                            <span className="text-xl font-bold">{car.km.toLocaleString()} km</span>
                        </div>
                        <div className="glass-card p-4 text-center">
                            <span className="block text-gray-400 text-sm">Fuel Type</span>
                            <span className="text-xl font-bold">{car.fuel}</span>
                        </div>
                        <div className="glass-card p-4 text-center">
                            <span className="block text-gray-400 text-sm">Transmission</span>
                            <span className="text-xl font-bold">{car.transmission}</span>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold mb-4 text-neonBlue">Description</h3>
                        <p className="text-gray-300 leading-relaxed">
                            {car.description}
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <Link to="/contact" className="flex-1">
                            <button className="btn-primary w-full py-4 text-lg">Inquire Now</button>
                        </Link>
                        <button className="btn-outline flex-1 py-4 text-lg">Schedule Test Drive</button>
                    </div>
                </div>
            </div>

            {/* Similar Cars */}
            {similarCars.length > 0 && (
                <div className="mt-20">
                    <h2 className="text-3xl font-bold mb-8">Similar <span className="text-neonBlue">Vehicles</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {similarCars.map(similarCar => (
                            <CarCard key={similarCar.id} car={similarCar} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default CarDetails;
