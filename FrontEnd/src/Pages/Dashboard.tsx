import { Link } from 'react-router-dom';
import { clearAuth } from '../Services/api';

function Dashboard() {
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        clearAuth();
        window.location.href = '/';
    };

    return (
        <div className="container mt-5">
            <Link to="/customers" className="btn btn-primary me-2">
                Manage Customers
            </Link>
            <h2>Customer Management Dashboard</h2>

            <p>Welcome, {username || 'User'}!</p>

            <button
                className="btn btn-danger"
                onClick={handleLogout}
            >
                Logout
            </button>
        </div>
    );
}

export default Dashboard;
