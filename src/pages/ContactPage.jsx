import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    const validate = () => {
        const errs = {};
        if (!formData.name.trim()) errs.name = 'Please enter your full name.';
        if (!formData.email.trim()) errs.email = 'Please enter your email address.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Please enter a valid email address.';
        if (!formData.phone.trim()) errs.phone = 'Please enter your phone number.';
        else if (!/^[0-9+\-\s()]{6,}$/.test(formData.phone)) errs.phone = 'Please enter a valid phone number.';
        if (!formData.message.trim()) errs.message = 'Please describe your project or inquiry.';
        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess('');
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setSubmitting(true);
        try {
            const fd = new FormData();
            Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
            const res = await fetch('/api/contact', { method: 'POST', body: fd });
            const data = await res.json();
            if (data.success) {
                setFormData({ name: '', email: '', phone: '', message: '' });
                setSuccess('Thank you for reaching out. Our team will contact you within 24 hours.');
            } else {
                alert('Error: ' + (data.message || 'Something went wrong'));
            }
        } catch {
            alert('An error occurred. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="section contact-section">
            <div className="container">
                <h1 className="page-heading" style={{ fontFamily: "'Montserrat'", fontSize: '2.8rem', fontWeight: 800, color: 'var(--dark)', marginBottom: '30px', textAlign: 'left', marginTop: '70px' }}>
                    𝐜𝐨𝐧𝐭𝐚𝐜𝐭
                </h1>
                <div className="contact-layout">
                    <div>
                        <h2 className="sectiontitle1">Talk to Our Team</h2>
                        <p className="section-subtitle">Choose the best way to reach us</p>
                        <div className="contact-channel-grid">
                            <a href="tel:+971501234567" className="contact-channel-card" id="contactPhone">
                                <div className="contact-channel-icon phone"><i className="fas fa-phone-alt"></i></div>
                                <div className="contact-channel-content">
                                    <h3>Phone</h3>
                                    <p>Call us for urgent rentals and support.</p>
                                    <span className="contact-channel-meta">+971 50 123 4567</span>
                                </div>
                            </a>
                            <a href="https://wa.me/971501234567" className="contact-channel-card" id="contactWhatsapp" target="_blank" rel="noopener noreferrer">
                                <div className="contact-channel-icon whatsapp"><i className="fab fa-whatsapp"></i></div>
                                <div className="contact-channel-content">
                                    <h3>WhatsApp</h3>
                                    <p>Chat with our team instantly on WhatsApp.</p>
                                    <span className="contact-channel-meta">24/7 quick responses</span>
                                </div>
                            </a>
                            <a href="mailto:info@gulfcontractors.ae" className="contact-channel-card" id="contactEmail">
                                <div className="contact-channel-icon email"><i className="fas fa-envelope"></i></div>
                                <div className="contact-channel-content">
                                    <h3>Email</h3>
                                    <p>Share your project details and requirements.</p>
                                    <span className="contact-channel-meta">info@gulfcontractors.ae</span>
                                </div>
                            </a>
                            <a href="https://instagram.com" className="contact-channel-card" id="contactInstagram" target="_blank" rel="noopener noreferrer">
                                <div className="contact-channel-icon instagram"><i className="fab fa-instagram"></i></div>
                                <div className="contact-channel-content">
                                    <h3>Instagram</h3>
                                    <p>Follow our latest projects and updates.</p>
                                    <span className="contact-channel-meta">@linx</span>
                                </div>
                            </a>
                            <a href="https://maps.google.com/?q=Industrial+Area+Dubai+UAE" className="contact-channel-card" id="contactLocation" target="_blank" rel="noopener noreferrer">
                                <div className="contact-channel-icon location"><i className="fas fa-map-marker-alt"></i></div>
                                <div className="contact-channel-content">
                                    <h3>Location / Google Maps</h3>
                                    <p>View our yard and office on Google Maps.</p>
                                    <span className="contact-channel-meta">Industrial Area, Dubai, UAE</span>
                                </div>
                            </a>
                        </div>
                        <div className="working-hours">
                            <h3>Working Hours</h3>
                            <ul className="working-hours-list">
                                <li><span className="day">Monday – Saturday</span><span className="time">9:00 AM – 7:00 PM</span></li>
                                <li><span className="day">Sunday</span><span className="time closed">Closed</span></li>
                            </ul>
                        </div>
                    </div>

                    <div className="contact-form">
                        <h2 className="contact-form-title">Get in Touch</h2>
                        <p className="contact-form-subtitle">Send us a quick message and our team will respond within 24 hours.</p>
                        {success && <div className="form-success show" aria-live="polite">{success}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name *</label>
                                <input id="name" name="name" type="text" placeholder="John Doe" required value={formData.name} onChange={handleChange} />
                                {errors.name && <small className="field-error">{errors.name}</small>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email *</label>
                                <input id="email" name="email" type="email" placeholder="john@example.com" required value={formData.email} onChange={handleChange} />
                                {errors.email && <small className="field-error">{errors.email}</small>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">Phone *</label>
                                <input id="phone" name="phone" type="tel" placeholder="+971 50 123 4567" required value={formData.phone} onChange={handleChange} />
                                {errors.phone && <small className="field-error">{errors.phone}</small>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message *</label>
                                <textarea id="message" name="message" placeholder="Tell us about your project, timeline, and requirements..." rows="5" required value={formData.message} onChange={handleChange}></textarea>
                                {errors.message && <small className="field-error">{errors.message}</small>}
                            </div>
                            <button type="submit" className="btn-submit" disabled={submitting}>
                                {submitting ? <><i className="fas fa-spinner fa-spin"></i> Sending...</> : <><i className="fas fa-paper-plane"></i> Send Message</>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
