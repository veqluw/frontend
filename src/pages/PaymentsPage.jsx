import { useEffect, useState } from 'react';
import api from '../api/api';

export default function PaymentsPage() {
    const [payments, setPayments] = useState([]);
    const [error, setError] = useState('');

    const fetchPayments = async () => {
        try {
            const userId = localStorage.getItem('userId');
            const res = await api.get('/payments/by-user', {
                params: { userId }
            });
            setPayments(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch payments');
        }
    };

    useEffect(() => { fetchPayments(); }, []);

    return (
        <div className="container mt-4">
            <h3>Payment History</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <ul className="list-group mt-3">
                {payments.length === 0 && <li className="list-group-item">No payments yet.</li>}
                {payments.map(p => (
                    <li key={p.orderId} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>Order #{p.orderId} — Amount: ${p.paymentAmount}</div>
                        <div>Status: Paid</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
