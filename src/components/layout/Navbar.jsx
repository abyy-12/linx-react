import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useModal } from '../../context/ModalContext';
import useNavScroll from '../../hooks/useNavScroll';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { getItemCount } = useCart();
    const { openInquiry, openCart } = useModal();
    const location = useLocation();
    const itemCount = getItemCount();

    useNavScroll();

    const toggleMenu = () => {
        setMenuOpen(prev => !prev);
        document.body.style.overflow = !menuOpen ? 'hidden' : 'auto';
    };

    const closeMenu = () => {
        setMenuOpen(false);
        document.body.style.overflow = 'auto';
    };

    const isHome = location.pathname === '/';

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">
                    <Link to="/" onClick={closeMenu}>
                        <img src="/logo.jpeg" alt="LINX Logo" className="custom-logo" />
                    </Link>
                </div>

                <ul className={`nav-menu${menuOpen ? ' active' : ''}`} id="navMenu">
                    <li>
                        <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                            HOME
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/equipment" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                            EQUIPMENT
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/services" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                            SERVICES
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                            ABOUT
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/careers" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                            CAREERS
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                            CONTACT
                        </NavLink>
                    </li>
                </ul>

                <div className="nav-right">
                    <button className="cart-icon-btn" id="cartIcon" title="View Cart" onClick={openCart}>
                        <i className="fas fa-shopping-cart"></i>
                        <span className="cart-badge" id="cartBadge" style={{ display: itemCount > 0 ? 'flex' : 'none' }}>
                            {itemCount}
                        </span>
                    </button>
                    <button className="btn-primary" id="inquiryBtn" onClick={() => openInquiry()}>
                        <i className="fas fa-phone-alt"></i> Get Quote
                    </button>
                    <div className={`hamburger${menuOpen ? ' active' : ''}`} id="hamburger" onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        </nav>
    );
}
