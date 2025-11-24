import React from 'react';
import { useCars } from '../../context/CarContext';
import CarCard from '../../components/CarCard';

const Sold = () => {
    const { cars } = useCars();
    const soldCars = cars.filter(car => car.status === 'sold');

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Previously <span className="text-neonBlue">Sold</span></h1>
                <p className="text-gray-400">A showcase of our delivered excellence</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {soldCars.map(car => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </div>
    );
};

export default Sold;
