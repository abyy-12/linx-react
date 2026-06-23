import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useModal } from '../../context/ModalContext';

export default function CartModal() {
    const { cart, removeItem, updateQuantity, updateDates, clearCart, getCategoryLabel } = useCart();
    const { cartOpen, closeCart } = useModal();
    const [checkoutMode, setCheckoutMode] = useState(false);
    const [checkoutSuccess, setCheckoutSuccess] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [customerName, setCustomerName] = useState('');
    const [customerData, setCustomerData] = useState({ name: '', phone: '', email: '' });

    if (!cartOpen) return null;

    const handleClose = () => {
        setCheckoutMode(false);
        setCheckoutSuccess(false);
        closeCart();
    };

    const handleCheckout = () => {
        if (cart.length === 0) { alert('Your cart is empty'); return; }
        setCheckoutMode(true);
    };

    const handleCheckoutSubmit = async (e) => {
        e.preventDefault();
        if (!customerData.name || !customerData.phone || !customerData.email) {
            alert('Please fill in all fields'); return;
        }
        setSubmitting(true);
        const equipmentList = cart.map(item =>
            `${item.name} (Qty: ${item.quantity}, ${item.rentalDays} days: ${item.startDate} to ${item.endDate})`
        ).join('\n');
        const startDates = cart.map(item => item.startDate).sort();
        const endDates = cart.map(item => item.endDate).sort().reverse();

        const fd = new FormData();
        fd.append('name', customerData.name);
        fd.append('email', customerData.email);
        fd.append('phone', customerData.phone);
        fd.append('service', 'Cart Rental Inquiry');
        fd.append('message', `Rental inquiry for ${cart.length} equipment item(s)`);
        fd.append('equipment_list', equipmentList);
        fd.append('start_date', startDates[0] || '');
        fd.append('end_date', endDates[0] || '');

        try {
            const res = await fetch('/api/quote', { method: 'POST', body: fd });
            const data = await res.json();
            if (data.success) {
                setCustomerName(customerData.name);
                clearCart();
                setCheckoutSuccess(true);
                setCheckoutMode(false);
            } else {
                alert('Error: ' + (data.message || 'Something went wrong'));
            }
        } catch {
            alert('An error occurred. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const today = new Date().toISOString().split('T')[0];

    const renderCartItems = () => {
        if (cart.length === 0) {
            return (
                <div className="cart-empty">
                    <i className="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Start adding items to your rental cart</p>
                    <button className="btn-primary" onClick={handleClose}>
                        <i className="fas fa-arrow-left"></i> Continue Browsing
                    </button>
                </div>
            );
        }
        return (
            <div className="cart-items">
                {cart.map((item, index) => (
                    <div className="cart-item" key={`${item.id}-${item.startDate}-${index}`}>
                        <div className="cart-item-image">
                            <img src={item.image || 'https://via.placeholder.com/150'} alt={item.name} />
                        </div>
                        <div className="cart-item-details">
                            <h4>{item.name}</h4>
                            <p className="cart-item-category">{getCategoryLabel(item.category)}</p>
                            {item.brand && <p className="cart-item-brand"><strong>Brand:</strong> {item.brand}</p>}
                        </div>
                        <div className="cart-item-controls">
                            <div className="quantity-control">
                                <label>Quantity:</label>
                                <div className="quantity-input-group">
                                    <button className="qty-btn" onClick={() => item.quantity > 1 && updateQuantity(index, item.quantity - 1)}>-</button>
                                    <input type="number" value={item.quantity} min="1" className="qty-input"
                                        onChange={(e) => updateQuantity(index, parseInt(e.target.value) || 1)} />
                                    <button className="qty-btn" onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                                </div>
                            </div>
                            <div className="date-control">
                                <label>Start Date:</label>
                                <input type="date" value={item.startDate} className="date-input" min={today}
                                    onChange={(e) => updateDates(index, e.target.value, item.endDate)} />
                            </div>
                            <div className="date-control">
                                <label>End Date:</label>
                                <input type="date" value={item.endDate} className="date-input" min={item.startDate}
                                    onChange={(e) => updateDates(index, item.startDate, e.target.value)} />
                            </div>
                            <div className="cart-item-info">
                                <span><strong>Days:</strong> {item.rentalDays}</span>
                            </div>
                            <button className="btn-remove" onClick={() => removeItem(index)}>
                                <i className="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    const renderCheckoutForm = () => (
        <div style={{ padding: '5px 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <i className="fas fa-clipboard-check" style={{ fontSize: '2rem', color: '#8B0000' }}></i>
                <h3 style={{ margin: '10px 0 5px', color: '#1a1a2e' }}>Complete Your Rental Inquiry</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Enter your details and we will get back to you within 24 hours</p>
            </div>
            <div style={{ background: '#f8f9fa', borderRadius: '10px', padding: '15px', marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px', fontSize: '0.95rem', color: '#555' }}>
                    <i className="fas fa-boxes" style={{ color: '#8B0000', marginRight: '6px' }}></i>
                    Equipment Summary ({cart.length} item{cart.length > 1 ? 's' : ''})
                </h4>
                {cart.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                            <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <strong>{item.name}</strong>
                            <div style={{ fontSize: '0.82rem', color: '#666' }}>Qty: {item.quantity} &bull; {item.rentalDays} days</div>
                        </div>
                    </div>
                ))}
            </div>
            <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <input type="text" placeholder="Full Name *" required value={customerData.name}
                    onChange={(e) => setCustomerData(p => ({ ...p, name: e.target.value }))}
                    style={{ padding: '12px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '0.95rem' }} />
                <input type="tel" placeholder="Phone Number *" required value={customerData.phone}
                    onChange={(e) => setCustomerData(p => ({ ...p, phone: e.target.value }))}
                    style={{ padding: '12px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '0.95rem' }} />
                <input type="email" placeholder="Email Address *" required value={customerData.email}
                    onChange={(e) => setCustomerData(p => ({ ...p, email: e.target.value }))}
                    style={{ padding: '12px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '0.95rem' }} />
                <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                    <button type="button" onClick={() => setCheckoutMode(false)}
                        style={{ flex: 1, padding: '12px', background: '#f0f0f0', color: '#333', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
                        <i className="fas fa-arrow-left"></i> Back
                    </button>
                    <button type="submit" disabled={submitting}
                        style={{ flex: 2, padding: '12px', background: '#8B0000', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
                        {submitting ? 'Submitting...' : 'Submit Inquiry'}
                    </button>
                </div>
            </form>
        </div>
    );

    const renderSuccess = () => (
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: '#28a745', marginBottom: '15px' }}></i>
            <h3>Inquiry Submitted!</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
                Thank you, <strong>{customerName}</strong>! We will contact you within 24 hours.
            </p>
            <button onClick={handleClose}
                style={{ padding: '12px 30px', background: '#8B0000', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
                Close
            </button>
        </div>
    );

    return (
        <div className="modal" style={{ display: 'flex', zIndex: 9999 }} onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}>
            <div className="modal-content cart-modal-content">
                <button className="modal-close" onClick={handleClose}>&times;</button>
                <h2><i className="fas fa-shopping-cart"></i> Rental Cart</h2>
                <div id="cartContent">
                    {checkoutSuccess ? renderSuccess() : checkoutMode ? renderCheckoutForm() : renderCartItems()}
                </div>
                {!checkoutMode && !checkoutSuccess && cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-actions">
                            <button className="btn-outline" onClick={handleClose}>
                                <i className="fas fa-arrow-left"></i> Continue Shopping
                            </button>
                            <button className="btn-primary" onClick={handleCheckout}>
                                <i className="fas fa-check"></i> Proceed to Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
