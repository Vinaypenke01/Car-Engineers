import React from 'react';

const FilterBar = ({ filters, setFilters }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="glass-card-light p-6 mb-8 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label className="block text-sm font-medium text-textLight mb-2">Search</label>
                    <input
                        type="text"
                        name="search"
                        placeholder="Search model..."
                        value={filters.search}
                        onChange={handleChange}
                        className="input-field"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-textLight mb-2">Brand</label>
                    <select
                        name="brand"
                        value={filters.brand}
                        onChange={handleChange}
                        className="input-field"
                    >
                        <option value="">All Brands</option>
                        <option value="Audi">Audi</option>
                        <option value="Porsche">Porsche</option>
                        <option value="Tesla">Tesla</option>
                        <option value="Lamborghini">Lamborghini</option>
                        <option value="Mercedes-Benz">Mercedes-Benz</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-textLight mb-2">Fuel Type</label>
                    <select
                        name="fuel"
                        value={filters.fuel}
                        onChange={handleChange}
                        className="input-field"
                    >
                        <option value="">All Fuel Types</option>
                        <option value="Petrol">Petrol</option>
                        <option value="Electric">Electric</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="Diesel">Diesel</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-textLight mb-2">Max Price: ${Number(filters.maxPrice).toLocaleString()}</label>
                    <input
                        type="range"
                        name="maxPrice"
                        min="0"
                        max="500000"
                        step="10000"
                        value={filters.maxPrice}
                        onChange={handleChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
