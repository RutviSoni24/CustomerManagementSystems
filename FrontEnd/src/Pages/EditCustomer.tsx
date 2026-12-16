import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
    getCustomerById,
    updateCustomer
} from '../Services/customerService';
import type { CustomerRequest } from '../Types/Customer';

function EditCustomer() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [form, setForm] = useState<CustomerRequest>({
        customerName: '',
        email: '',
        phone: '',
        address: ''
    });

    const validId = id !== undefined && Number.isInteger(Number(id)) && Number(id) > 0;

    const [loading, setLoading] = useState(validId);
    const [error, setError] = useState(validId ? '' : 'Invalid customer ID.');

    useEffect(() => {
        const loadCustomer = async () => {
            try {
                const customer = await getCustomerById(Number(id));

                setForm({
                    customerName: customer.customerName,
                    email: customer.email,
                    phone: customer.phone,
                    address: customer.address
                });
            } catch {
                setError('Unable to load customer.');
            } finally {
                setLoading(false);
            }
        };

        if (validId) {
            void loadCustomer();
        }
    }, [id, validId]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!/^\d{10}$/.test(form.phone)) {
            setError('Mobile number must contain exactly 10 digits.');
            return;
        }

        try {
            await updateCustomer(Number(id), form);
            alert('Customer updated successfully!');
            navigate('/customers');
        } catch {
            setError('Unable to update customer.');
        }
    };

    if (loading) return <div className="container mt-4">Loading...</div>;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '650px' }}>
                <h3 className="mb-4">Edit Customer</h3>

                {error && <div className="alert alert-danger">{error}</div>}

                {!error && (
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Customer Name</label>
                            <input
                                name="customerName"
                                className="form-control"
                                value={form.customerName}
                                onChange={handleChange}
                                required
                                maxLength={150}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={form.email}
                                onChange={handleChange}
                                required
                                maxLength={150}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Phone</label>
                            <input
                                name="phone"
                                type="tel"
                                className="form-control"
                                value={form.phone}
                                onChange={handleChange}
                                required
                                inputMode="numeric"
                                pattern="[0-9]{10}"
                                maxLength={10}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Address</label>
                            <textarea
                                name="address"
                                className="form-control"
                                rows={3}
                                value={form.address}
                                onChange={handleChange}
                                maxLength={300}
                            />
                        </div>

                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-primary">
                                Update Customer
                            </button>

                            <Link to="/customers" className="btn btn-secondary">
                                Cancel
                            </Link>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default EditCustomer;
