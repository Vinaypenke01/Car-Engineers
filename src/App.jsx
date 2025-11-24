import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home/Home';
import Stock from './pages/Stock/Stock';
import CarDetails from './pages/CarDetails/CarDetails';
import Sold from './pages/Sold/Sold';
import Contact from './pages/Contact/Contact';
import Login from './pages/Admin/Login';
import Dashboard from './pages/Admin/Dashboard';
import AddCar from './pages/Admin/AddCar';
import EditCar from './pages/Admin/EditCar';
import CreateAdmin from './pages/Admin/CreateAdmin';
import { CarProvider, useCars } from './context/CarContext';

const ProtectedRoute = ({ children }) => {
  const { isAdmin } = useCars();
  return isAdmin ? children : <Navigate to="/admin/login" />;
};

function App() {
  return (
    <CarProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="stock" element={<Stock />} />
            <Route path="car/:id" element={<CarDetails />} />
            <Route path="sold" element={<Sold />} />
            <Route path="contact" element={<Contact />} />

            {/* Admin Routes */}
            <Route path="admin/login" element={<Login />} />
            <Route path="admin/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="admin/add-car" element={
              <ProtectedRoute>
                <AddCar />
              </ProtectedRoute>
            } />
            <Route path="admin/edit/:id" element={
              <ProtectedRoute>
                <EditCar />
              </ProtectedRoute>
            } />
            <Route path="admin/create-admin" element={
              <ProtectedRoute>
                <CreateAdmin />
              </ProtectedRoute>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </CarProvider>
  );
}

export default App;
