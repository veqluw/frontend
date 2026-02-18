import { useState } from 'react';
import api from '../api/api';

export default function OrderForm({ onSuccess }) {
    const [items, setItems] = useState([{ itemId:'', quantity:1 }]);
    const [error, setError] = useState('');

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    }

    const handleAddItem = () => setItems([...items, { itemId:'', quantity:1 }]);

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await api.post('/api/orders/create', {
                userId: localStorage.getItem('userId'),
                items: items.map(i=>({ itemId: parseInt(i.itemId), quantity: parseInt(i.quantity) }))
            });
            setItems([{ itemId:'', quantity:1 }]);
            onSuccess();
        } catch(err) {
            setError(err.response?.data?.message || 'Failed to create order');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}
            {items.map((i, idx) => (
                <div key={idx} className="d-flex mb-2">
                    <input type="number" placeholder="Item ID" className="form-control me-2"
                           value={i.itemId} onChange={e=>handleItemChange(idx,'itemId',e.target.value)} />
                    <input type="number" placeholder="Quantity" className="form-control me-2"
                           value={i.quantity} onChange={e=>handleItemChange(idx,'quantity',e.target.value)} />
                </div>
            ))}
            <button type="button" className="btn btn-secondary me-2" onClick={handleAddItem}>Add Item</button>
            <button type="submit" className="btn btn-primary">Create Order</button>
        </form>
    )
}
