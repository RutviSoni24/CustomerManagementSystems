
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCustomerById } from '../Services/customerService';
import type { Customer } from '../Types/Customer';

function CustomerDetails() {
    const { id } = useParams<{ id: string }>();
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadCustomer = async () => {
            try {
                const data = await getCustomerById(Number(id));
                setCustomer(data);
            } catch {
                setError('Customer not found.');
            }
        };

        if (id) loadCustomer();
    }, [id]);

    if (error) return <div className="container mt-4 alert alert-danger">{error}</div>;

    if (!customer) return <div className="container mt-4">Loading customer...</div>;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '650px' }}>
                <h3 className="mb-4">Customer Details</h3>

                <p><strong>Customer ID:</strong> {customer.customerId}</p>
                <p><strong>Name:</strong> {customer.customerName}</p>
                <p><strong>Email:</strong> {customer.email}</p>
                <p><strong>Phone:</strong> {customer.phone}</p>
                <p><strong>Address:</strong> {customer.address}</p>

                <div className="d-flex gap-2">
                    <Link
                        to={`/customers/edit/${customer.customerId}`}
                        className="btn btn-warning"
                    >
                        Edit
                    </Link>

                    <Link to="/customers" className="btn btn-secondary">
                        Back to Customers
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default CustomerDetails;
