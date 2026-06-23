import { useState, useEffect } from 'react';

export default function ContactWidget() {
    const [isOpen, setIsOpen] = useState(false);

    const closePanel = () => setIsOpen(false);

    useEffect(() => {
        const handleEsc = (e) => { if (e.key === 'Escape' && isOpen) closePanel(); };
        const handleClickOutside = (e) => {
            const widget = document.getElementById('contactWidget');
            if (widget && !widget.contains(e.target) && isOpen) closePanel();
        };
        document.addEventListener('keydown', handleEsc);
        document.addEventListener('click', handleClickOutside);
        return () => { document.removeEventListener('keydown', handleEsc); document.removeEventListener('click', handleClickOutside); };
    }, [isOpen]);

    return (
        <div id="contactWidget" className={`contact-widget${isOpen ? ' open' : ''}`}>
            <button className="contact-widget-toggle" onClick={(e) => { e.stopPropagation(); setIsOpen(prev => !prev); }} aria-label="Contact Options">
                <i className="fas fa-comments" style={{ display: isOpen ? 'none' : 'block' }}></i>
                <span className="contact-widget-close-icon" style={{ display: isOpen ? 'flex' : 'none' }}>
                    <i className="fas fa-times"></i>
                </span>
            </button>
            <div className={`contact-widget-panel${isOpen ? ' active' : ''}`} style={{ display: isOpen ? 'block' : 'none' }} onClick={(e) => e.stopPropagation()}>
                <div className="contact-widget-header">
                    <h3>Get in Touch</h3>
                    <p>Choose your preferred way to contact us</p>
                </div>
                <div className="contact-widget-options">
                    <a href="mailto:infolinxtransport@gmail.com" className="contact-option" data-type="email" onClick={() => setTimeout(closePanel, 100)}>
                        <div className="contact-option-icon email"><i className="fas fa-envelope"></i></div>
                        <div className="contact-option-content">
                            <span className="contact-option-label">Email</span>
                            <span className="contact-option-value">infolinxtransport@gmail.com</span>
                        </div>
                    </a>
                    <a href="https://wa.me/971508325721" target="_blank" rel="noopener noreferrer" className="contact-option" data-type="whatsapp" onClick={() => setTimeout(closePanel, 100)}>
                        <div className="contact-option-icon whatsapp"><i className="fab fa-whatsapp"></i></div>
                        <div className="contact-option-content">
                            <span className="contact-option-label">WhatsApp</span>
                            <span className="contact-option-value">+971 50 832 5721</span>
                        </div>
                    </a>
                    <a href="tel:+971508325721" className="contact-option" data-type="phone" onClick={() => setTimeout(closePanel, 100)}>
                        <div className="contact-option-icon phone"><i className="fas fa-phone"></i></div>
                        <div className="contact-option-content">
                            <span className="contact-option-label">Call Us</span>
                            <span className="contact-option-value">+971 50 832 5721</span>
                        </div>
                    </a>
                    <a href="https://www.instagram.com/linxrental" target="_blank" rel="noopener noreferrer" className="contact-option" data-type="instagram" onClick={() => setTimeout(closePanel, 100)}>
                        <div className="contact-option-icon instagram"><i className="fab fa-instagram"></i></div>
                        <div className="contact-option-content">
                            <span className="contact-option-label">Instagram</span>
                            <span className="contact-option-value">@linxrental</span>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
}
