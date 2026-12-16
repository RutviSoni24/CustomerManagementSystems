import api from './api';
import type { Customer, CustomerRequest } from '../Types/Customer';

export const getCustomers = async () => {
    const response = await api.get<Customer[]>('/Customer/Getall');
    return response.data;
};

export const getCustomerById = async (id: number) => {
    const response = await api.get<Customer>(`/Customer/GetById/${id}`);
    return response.data;
};
export const addCustomer = async (data: CustomerRequest) => {
    const response = await api.post('/Customer/Create', data);
    return response.data;
};

export const updateCustomer = async (
    id: number,
    data: CustomerRequest
) => {
    const response = await api.put(`/Customer/Update/${id}`, data);
    return response.data;
};

export const deleteCustomer = async (id: number) => {
    const response = await api.delete(`/Customer/Delete/${id}`);
    return response.data;
};
