import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useModal } from '../../context/ModalContext';
import { equipmentItems, getCategoryLabel } from '../../data/equipment';

export default function RentalModal() {
    const { addItem } = useCart();
    const { rentalModalOpen, rentalItemId, closeRental, openCart } = useModal();
    const [quantity, setQuantity] = useState(1);
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const [startDate, setStartDate] = useState(today);
    const [endDate, setEndDate] = useState(tomorrow);

    if (!rentalModalOpen || !rentalItemId) return null;

    const item = equipmentItems.find(e => e.id === rentalItemId);
    if (!item) return null;

    const calcDays = () => {
        const s = new Date(startDate), e = new Date(endDate);
        if (e < s) return 0;
        return Math.ceil(Math.abs(e - s) / (1000 * 60 * 60 * 24)) + 1;
    };

    const handleAdd = () => {
        if (!startDate || !endDate) { alert('Please select both start and end dates'); return; }
        if (new Date(endDate) < new Date(startDate)) { alert('End date must be after start date'); return; }
        const success = addItem({ ...item, rentalDetails: { quantity, startDate, endDate } });
        if (success) {
            closeRental();
            setTimeout(() => openCart(), 1000);
        }
    };

    return (
        <div className="modal" style={{ display: 'flex' }} onClick={(e) => { if (e.target === e.currentTarget) closeRental(); }}>
            <div className="modal-content rental-modal-content">
                <button className="modal-close" onClick={closeRental}>&times;</button>
                <h2><i className="fas fa-calendar-alt"></i> Rent Equipment</h2>
                <div>
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div className="rental-item-info">
                            <img src={item.image} alt={item.name} />
                            <div>
                                <h3>{item.name}</h3>
                                <p><strong>Brand:</strong> {item.brand}</p>
                                <p><strong>Category:</strong> {getCategoryLabel(item.category)}</p>
                            </div>
                        </div>
                        <div className="rental-form">
                            <div className="form-group">
                                <label>Quantity</label>
                                <div className="quantity-input-group">
                                    <button type="button" className="qty-btn" onClick={() => quantity > 1 && setQuantity(q => q - 1)}>-</button>
                                    <input type="number" value={quantity} min="1" max="10" onChange={(e) => setQuantity(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))} />
                                    <button type="button" className="qty-btn" onClick={() => quantity < 10 && setQuantity(q => q + 1)}>+</button>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Start Date</label>
                                <input type="date" value={startDate} min={today} onChange={(e) => {
                                    setStartDate(e.target.value);
                                    const minEnd = new Date(new Date(e.target.value).getTime() + 86400000).toISOString().split('T')[0];
                                    if (endDate < minEnd) setEndDate(minEnd);
                                }} required />
                            </div>
                            <div className="form-group">
                                <label>End Date</label>
                                <input type="date" value={endDate} min={new Date(new Date(startDate).getTime() + 86400000).toISOString().split('T')[0]} onChange={(e) => setEndDate(e.target.value)} required />
                            </div>
                            <div className="rental-summary">
                                <p><strong>Rental Days:</strong> <span>{calcDays()}</span> days</p>
                            </div>
                            <button className="btn-primary btn-large" onClick={handleAdd} style={{ width: '100%', padding: '16px', fontSize: '1.1rem', marginTop: 'auto' }}>
                                <i className="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
