import { useEffect, useState } from 'react';
import api from '../api/api';

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');
    const [items, setItems] = useState([{ itemId: '', quantity: '' }]);
    const [editingOrderId, setEditingOrderId] = useState(null);
    const [editItems, setEditItems] = useState([]);

    const userId = localStorage.getItem('userId');

    const fetchOrders = async () => {
        try {
            const res = await api.get(`/api/orders/user/${userId}`);
            setOrders(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch orders');
        }
    };

    useEffect(() => { fetchOrders(); }, []);

    const handleCreateOrder = async () => {
        try {
            const orderItems = items.map(i => ({
                itemId: parseInt(i.itemId),
                quantity: parseInt(i.quantity)
            }));
            await api.post('/api/orders/create', { userId: parseInt(userId), items: orderItems });
            setItems([{ itemId: '', quantity: '' }]);
            fetchOrders();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create order');
        }
    };

    const handleDelete = async (order) => {
        if (window.confirm(`Delete Order #${order.id}?`)) {
            try {
                await api.delete(`/api/orders/${order.id}`);
                setOrders(prev => prev.filter(o => o.id !== order.id));
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete order');
            }
        }
    };

    const handlePay = async (order) => {
        try {
            await api.post('/payments/create', {
                orderId: order.id,
                userId,
                paymentAmount: order.totalPrice
            });
            setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: 'PAID' } : o));
        } catch (err) {
            alert(err.response?.data?.message || 'Payment failed');
        }
    };

    const startEdit = (order) => {
        setEditingOrderId(order.id);

        setEditItems(order.items.map(i => ({ ...i })));
    };

    const handleUpdateOrder = async () => {
        try {
            const updatedItems = editItems.map(i => ({
                itemId: parseInt(i.itemId),
                quantity: parseInt(i.quantity)
            }));
            await api.patch(`/api/orders/${editingOrderId}`, { userId: parseInt(userId), items: updatedItems });
            setEditingOrderId(null);
            setEditItems([]);
            fetchOrders();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update order');
        }
    };

    return (
        <div className="container mt-4">
            <h3>My Orders</h3>
            {error && <div className="alert alert-danger">{error}</div>}

            {}
            <div className="card mb-4 p-3">
                <h5>Create New Order</h5>
                {items.map((i, idx) => (
                    <div key={idx} className="d-flex gap-2 mb-2">
                        <input
                            type="number"
                            placeholder="Item ID"
                            value={i.itemId}
                            onChange={e => {
                                const newItems = [...items];
                                newItems[idx].itemId = e.target.value;
                                setItems(newItems);
                            }}
                            className="form-control"
                        />
                        <input
                            type="number"
                            placeholder="Quantity"
                            value={i.quantity}
                            onChange={e => {
                                const newItems = [...items];
                                newItems[idx].quantity = e.target.value;
                                setItems(newItems);
                            }}
                            className="form-control"
                        />
                        {idx === items.length - 1 && (
                            <button className="btn btn-secondary" onClick={() => setItems([...items, { itemId: '', quantity: '' }])}>
                                +
                            </button>
                        )}
                    </div>
                ))}
                <button className="btn btn-primary" onClick={handleCreateOrder}>Create Order</button>
            </div>

            {}
            <ul className="list-group">
                {orders.map(order => (
                    <li key={order.id} className="list-group-item">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <strong>Order #{order.id}</strong> — Total: ${order.totalPrice} — Status: {order.status}
                            </div>
                            <div className="d-flex gap-2">
                                {order.status !== 'PAID' && (
                                    <>
                                        <button className="btn btn-sm btn-success" onClick={() => handlePay(order)}>Pay</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(order)}>Delete</button>
                                        <button className="btn btn-sm btn-warning" onClick={() => startEdit(order)}>Edit</button>
                                    </>
                                )}
                            </div>
                        </div>

                        {}
                        {editingOrderId === order.id && (
                            <div className="mt-2 p-2 border">
                                {editItems.map((i, idx) => (
                                    <div key={idx} className="d-flex gap-2 mb-2">
                                        <input
                                            type="number"
                                            value={i.itemId}
                                            onChange={e => {
                                                const newEdit = [...editItems];
                                                newEdit[idx].itemId = e.target.value;
                                                setEditItems(newEdit);
                                            }}
                                            className="form-control"
                                        />
                                        <input
                                            type="number"
                                            value={i.quantity}
                                            onChange={e => {
                                                const newEdit = [...editItems];
                                                newEdit[idx].quantity = e.target.value;
                                                setEditItems(newEdit);
                                            }}
                                            className="form-control"
                                        />
                                        {idx === editItems.length - 1 && (
                                            <button className="btn btn-secondary" onClick={() => setEditItems([...editItems, { itemId: '', quantity: '' }])}>
                                                +
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button className="btn btn-primary me-2" onClick={handleUpdateOrder}>Save</button>
                                <button className="btn btn-secondary" onClick={() => setEditingOrderId(null)}>Cancel</button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
