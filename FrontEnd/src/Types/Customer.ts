
export interface Customer {
    customerId: number;
    customerName: string;
    email: string;
    phone: string;
    address: string;
    createdate?: string;
    updatedate?: string;
}

export interface CustomerRequest {
    customerName: string;
    email: string;
    phone: string;
    address: string;
}
