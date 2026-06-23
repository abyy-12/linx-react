import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { ModalProvider } from './context/ModalContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import InquiryModal from './components/modals/InquiryModal';
import CartModal from './components/modals/CartModal';
import RentalModal from './components/modals/RentalModal';
import ContactWidget from './components/widgets/ContactWidget';
import HomePage from './pages/HomePage';
import EquipmentPage from './pages/EquipmentPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
    return (
        <Router>
            <CartProvider>
                <ModalProvider>
                    <ScrollToTop />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/equipment" element={<EquipmentPage />} />
                        <Route path="/services" element={<ServicesPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/careers" element={<CareersPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                    </Routes>
                    <Footer />
                    <InquiryModal />
                    <CartModal />
                    <RentalModal />
                    <ContactWidget />
                </ModalProvider>
            </CartProvider>
        </Router>
    );
}

export default App;
