import { useState, useRef, useEffect } from 'react';
import { useModal } from '../../context/ModalContext';

export default function InquiryModal() {
    const { inquiryOpen, closeInquiry, preSelectedService } = useModal();
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const formRef = useRef(null);

    useEffect(() => {
        if (preSelectedService) {
            setFormData(prev => ({ ...prev, service: preSelectedService }));
        }
    }, [preSelectedService]);

    useEffect(() => {
        if (!inquiryOpen) {
            setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        }
    }, [inquiryOpen]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const fd = new FormData();
            Object.entries(formData).forEach(([key, val]) => fd.append(key, val));
            const res = await fetch('/api/quote', { method: 'POST', body: fd });
            const data = await res.json();
            if (data.success) {
                alert('Thank you for your inquiry!\n\nOur team will contact you within 24 hours.');
                closeInquiry();
            } else {
                alert('Error: ' + (data.message || 'Something went wrong'));
            }
        } catch {
            alert('An error occurred. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (!inquiryOpen) return null;

    return (
        <div className="modal" style={{ display: 'flex' }} onClick={(e) => { if (e.target === e.currentTarget) closeInquiry(); }}>
            <div className="modal-content">
                <button className="modal-close" onClick={closeInquiry}>&times;</button>
                <h2><i className="fas fa-file-invoice"></i> Request a Quote</h2>
                <form ref={formRef} onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <select name="service" value={formData.service} onChange={handleChange} required>
                            <option value="" disabled>Select Service Required</option>
                            <option>Heavy Equipment Rental</option>
                            <option>Transportation Services</option>
                            <option>Water Supply Services</option>
                            <option>Vehicle Rentals</option>
                            <option>Staff Transportation</option>
                            <option>Multiple Services</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <textarea name="message" placeholder="Project Details & Requirements" rows="3" value={formData.message} onChange={handleChange}></textarea>
                    </div>
                    <button type="submit" className="btn-submit" disabled={submitting}>
                        {submitting ? <><i className="fas fa-spinner fa-spin"></i> Sending...</> : <><i className="fas fa-paper-plane"></i> Submit Quote Request</>}
                    </button>
                </form>
            </div>
        </div>
    );
}
