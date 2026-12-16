import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCustomers, deleteCustomer } from '../Services/customerService';
import type { Customer } from '../Types/Customer';
import axios from 'axios';

function CustomerList() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let ignore = false;

        const load = async () => {
            try {
                const data = await getCustomers();
                if (!ignore) {
                    setCustomers(data);
                    setError('');
                }
            } catch (error: unknown) {
                if (!ignore) {
                    if (axios.isAxiosError(error)) {
                        const message = error.response?.data?.message;
                        setError(
                            message
                                ? `${message} (HTTP ${error.response?.status ?? 'request failed'})`
                                : error.code === 'ERR_NETWORK'
                                    ? 'Cannot connect to the API. Check that the backend is running and HTTPS CORS is configured.'
                                    : `Unable to load customers. (HTTP ${error.response?.status ?? 'request failed'})`
                        );
                    } else {
                        setError('Unable to load customers.');
                    }
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        void load();

        return () => {
            ignore = true;
        };
    }, []);

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this customer?')) {
            return;
        }

        try {
            await deleteCustomer(id);
            setCustomers(prev => prev.filter(c => c.customerId !== id));
        } catch {
            alert('Unable to delete customer.');
        }
    };

    const filteredCustomers = customers.filter(customer =>
        customer.customerName.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search)
    );

    if (loading) return <div className="container mt-4">Loading customers...</div>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Customer Management</h2>
                <Link to="/customers/add" className="btn btn-primary">
                    + Add Customer
                </Link>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="card shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Address</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-4">
                                        No customers found.
                                    </td>
                                </tr>
                            ) : (
                                filteredCustomers.map(customer => (
                                    <tr key={customer.customerId}>
                                        <td>{customer.customerId}</td>
                                        <td>{customer.customerName}</td>
                                        <td>{customer.email}</td>
                                        <td>{customer.phone}</td>
                                        <td>{customer.address}</td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <Link
                                                    to={`/customers/edit/${customer.customerId}`}
                                                    className="btn btn-sm btn-warning"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => handleDelete(customer.customerId)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <p className="text-muted mt-3">
                Total customers: {filteredCustomers.length}
            </p>
        </div>
    );
}

export default CustomerList;
