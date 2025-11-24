import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const CarContext = createContext();

export const useCars = () => useContext(CarContext);

export const CarProvider = ({ children }) => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isAdmin, setIsAdmin] = useState(() => {
        return localStorage.getItem('isAdmin') === 'true';
    });

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const response = await api.get('/cars/');
            setCars(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching cars:", err);
            setError("Failed to fetch cars");
            setLoading(false);
        }
    };

    const login = () => {
        setIsAdmin(true);
        localStorage.setItem('isAdmin', 'true');
    };

    const logout = () => {
        setIsAdmin(false);
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    };

    const addCar = async (car) => {
        try {
            const response = await api.post('/cars/', car);
            setCars([...cars, response.data]);
        } catch (err) {
            console.error("Error adding car:", err);
            throw err;
        }
    };

    const updateCar = async (id, updatedCar) => {
        try {
            const response = await api.put(`/cars/${id}/`, updatedCar);
            setCars(cars.map(c => c.id === id ? response.data : c));
        } catch (err) {
            console.error("Error updating car:", err);
            throw err;
        }
    };

    const deleteCar = async (id) => {
        try {
            await api.delete(`/cars/${id}/`);
            setCars(cars.filter(c => c.id !== id));
        } catch (err) {
            console.error("Error deleting car:", err);
            throw err;
        }
    };

    return (
        <CarContext.Provider value={{ cars, loading, error, isAdmin, login, logout, addCar, updateCar, deleteCar }}>
            {children}
        </CarContext.Provider>
    );
};
