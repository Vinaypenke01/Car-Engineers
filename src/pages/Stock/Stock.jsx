import React, { useState, useEffect } from 'react';
import { useCars } from '../../context/CarContext';
import CarCard from '../../components/CarCard';
import FilterBar from '../../components/FilterBar';

const Stock = () => {
    const { cars } = useCars();
    const [filteredCars, setFilteredCars] = useState([]);
    const [filters, setFilters] = useState({
        search: '',
        brand: '',
        fuel: '',
        maxPrice: 500000
    });

    useEffect(() => {
        const result = cars.filter(car => {
            const matchesStatus = car.status === 'available';
            const matchesSearch = car.model.toLowerCase().includes(filters.search.toLowerCase()) ||
                car.brand.toLowerCase().includes(filters.search.toLowerCase());
            const matchesBrand = filters.brand === '' || car.brand === filters.brand;
            const matchesFuel = filters.fuel === '' || car.fuel === filters.fuel;
            const matchesPrice = car.price <= filters.maxPrice;

            return matchesStatus && matchesSearch && matchesBrand && matchesFuel && matchesPrice;
        });
        setFilteredCars(result);
    }, [filters, cars]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Current <span className="text-neonBlue">Stock</span></h1>
                <p className="text-gray-400">Explore our collection of premium vehicles</p>
            </div>

            <FilterBar filters={filters} setFilters={setFilters} />

            {filteredCars.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <h3 className="text-2xl font-bold text-gray-500">No cars found matching your criteria.</h3>
                    <button
                        onClick={() => setFilters({ search: '', brand: '', fuel: '', maxPrice: 500000 })}
                        className="mt-4 text-neonBlue hover:underline"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default Stock;
