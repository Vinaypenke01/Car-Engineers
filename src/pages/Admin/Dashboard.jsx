import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';

const Dashboard = () => {
    const { cars, deleteCar, logout } = useCars();

    // Calculate Stats
    const totalCars = cars.length;
    const availableCars = cars.filter(c => c.status === 'available').length;
    const soldCars = cars.filter(c => c.status === 'sold').length;
    const totalValue = cars.reduce((acc, c) => acc + c.price, 0);

    const StatCard = ({ title, value, icon, colorClass }) => (
        <div className="glass-card-light p-6 flex items-center justify-between bg-white">
            <div>
                <p className="text-textLight text-sm font-medium uppercase tracking-wider">{title}</p>
                <p className="text-3xl font-bold text-dark mt-1">{value}</p>
            </div>
            <div className={`p-3 rounded-full ${colorClass} bg-opacity-10`}>
                {icon}
            </div>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-dark">Admin <span className="text-primary">Dashboard</span></h1>
                <div className="space-x-4">
                    <Link to="/admin/add-car">
                        <button className="btn-primary">Add New Car</button>
                    </Link>
                    <Link to="/admin/create-admin">
                        <button className="btn-primary bg-purple-600 hover:bg-purple-700">Create Admin</button>
                    </Link>
                    <button onClick={logout} className="btn-outline text-red-500 border-red-500 hover:bg-red-500 hover:text-white">
                        Logout
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Cars"
                    value={totalCars}
                    colorClass="text-blue-500 bg-blue-500"
                    icon={<svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
                />
                <StatCard
                    title="Available"
                    value={availableCars}
                    colorClass="text-green-500 bg-green-500"
                    icon={<svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
                <StatCard
                    title="Sold"
                    value={soldCars}
                    colorClass="text-orange-500 bg-orange-500"
                    icon={<svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
                <StatCard
                    title="Total Value"
                    value={`₹${(totalValue / 10000000).toFixed(2)}Cr`}
                    colorClass="text-purple-500 bg-purple-500"
                    icon={<svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
            </div>

            <div className="glass-card-light overflow-hidden shadow-card bg-white">
                <table className="w-full text-left text-textLight">
                    <thead className="bg-gray-100 text-dark uppercase text-sm font-semibold">
                        <tr>
                            <th className="px-6 py-4">Model</th>
                            <th className="px-6 py-4">Brand</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {cars.map(car => (
                            <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-dark">{car.model}</td>
                                <td className="px-6 py-4 text-textLight">{car.brand}</td>
                                <td className="px-6 py-4 font-medium text-primary">₹{car.price.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${car.status === 'available' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                        {car.status.toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 space-x-3">
                                    <Link to={`/admin/edit/${car.id}`}>
                                        <button className="text-primary hover:text-blue-700 font-medium transition-colors">Edit</button>
                                    </Link>
                                    <button
                                        onClick={() => {
                                            if (window.confirm('Are you sure you want to delete this car?')) {
                                                deleteCar(car.id);
                                            }
                                        }}
                                        className="text-red-500 hover:text-red-700 font-medium transition-colors"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
