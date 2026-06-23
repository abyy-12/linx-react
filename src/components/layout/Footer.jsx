import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section footer-about">
                        <h3 className="footer-logo">LINX</h3>
                        <p className="footer-tagline">General Transporting and Contracting</p>
                        <p className="footer-description">
                            Your trusted partner for heavy equipment rental, transportation, and construction
                            materials across the Gulf region.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/equipment">Equipment</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Our Services</h4>
                        <ul>
                            <li><Link to="/services#services">Heavy Equipment Rental</Link></li>
                            <li><Link to="/services#services">Transport Services</Link></li>
                            <li><Link to="/services#services">Vehicle Rentals</Link></li>
                            <li><Link to="/services#services">Staff Transportation</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section footer-contact">
                        <h4>Contact Us</h4>
                        <ul>
                            <li>
                                <i className="fas fa-map-marker-alt"></i>
                                <span>M44,Musaffah,Abu Dhabi</span>
                            </li>
                            <li>
                                <i className="fas fa-phone"></i>
                                <span>+971 50 832 5721</span>
                            </li>
                            <li>
                                <i className="fas fa-envelope"></i>
                                <span>infolinxtransport@gmail.com</span>
                            </li>
                            <li>
                                <i className="fas fa-clock"></i>
                                <span>Sat - Thu: 8:00 AM - 6:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2024 LINX General Transporting and Contracting. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
