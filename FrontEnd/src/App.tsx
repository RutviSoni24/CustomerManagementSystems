import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { clearAuth, getTokenExpiration, isAuthenticated } from './Services/api';

import Login from './Pages/Login';
import Register from './Pages/Register';
import Dashboard from './Pages/Dashboard';

import CustomerList from './Pages/Customer';
import AddCustomer from './Pages/AddCustomer';
import EditCustomer from './Pages/EditCustomer';
import CustomerDetails from './Pages/CustomerDetails';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const navigate = useNavigate();

    useEffect(() => {
        const expireSession = () => {
            if (!isAuthenticated()) {
                clearAuth();
                navigate('/', { replace: true });
            }
        };

        expireSession();

        const expiration = getTokenExpiration();
        const timeout = expiration
            ? window.setTimeout(expireSession, Math.max(expiration - Date.now(), 0))
            : null;

        const interval = window.setInterval(expireSession, 30_000);

        return () => {
            if (timeout !== null) window.clearTimeout(timeout);
            window.clearInterval(interval);
        };
    }, [navigate]);

    return isAuthenticated() ? children : <Navigate to="/" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
                />

                <Route
                    path="/customers"
                    element={<ProtectedRoute><CustomerList /></ProtectedRoute>}
                />

                <Route
                    path="/customers/add"
                    element={<ProtectedRoute><AddCustomer /></ProtectedRoute>}
                />

                <Route
                    path="/customers/edit/:id"
                    element={<ProtectedRoute><EditCustomer /></ProtectedRoute>}
                />

                <Route
                    path="/customers/:id"
                    element={<ProtectedRoute><CustomerDetails /></ProtectedRoute>}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
