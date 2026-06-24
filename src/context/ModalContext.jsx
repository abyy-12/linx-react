import { createContext, useContext, useState, useCallback } from 'react';

const ModalContext = createContext();

export function ModalProvider({ children }) {
    const [inquiryOpen, setInquiryOpen] = useState(false);
    const [preSelectedService, setPreSelectedService] = useState('');
    const [cartOpen, setCartOpen] = useState(false);
    const [rentalModalOpen, setRentalModalOpen] = useState(false);
    const [rentalItemId, setRentalItemId] = useState(null);
    const [equipDetailOpen, setEquipDetailOpen] = useState(false);
    const [equipDetailItem, setEquipDetailItem] = useState(null);
    const [toast, setToast] = useState(null);

    const openInquiry = useCallback((service = '') => {
        setPreSelectedService(service);
        setInquiryOpen(true);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeInquiry = useCallback(() => {
        setInquiryOpen(false);
        setPreSelectedService('');
        document.body.style.overflow = 'auto';
    }, []);

    const openCart = useCallback(() => {
        setCartOpen(true);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeCart = useCallback(() => {
        setCartOpen(false);
        document.body.style.overflow = 'auto';
    }, []);

    const openRental = useCallback((itemId) => {
        setRentalItemId(itemId);
        setRentalModalOpen(true);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeRental = useCallback(() => {
        setRentalModalOpen(false);
        setRentalItemId(null);
        document.body.style.overflow = 'auto';
    }, []);

    const openEquipDetail = useCallback((item) => {
        setEquipDetailItem(item);
        setEquipDetailOpen(true);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeEquipDetail = useCallback(() => {
        setEquipDetailOpen(false);
        setEquipDetailItem(null);
        document.body.style.overflow = 'auto';
    }, []);

    const showToast = useCallback((message, type = 'success') => {
        setToast({ message, type });
    }, []);

    const clearToast = useCallback(() => {
        setToast(null);
    }, []);

    return (
        <ModalContext.Provider value={{
            inquiryOpen, preSelectedService, openInquiry, closeInquiry,
            cartOpen, openCart, closeCart,
            rentalModalOpen, rentalItemId, openRental, closeRental,
            equipDetailOpen, equipDetailItem, openEquipDetail, closeEquipDetail,
            toast, showToast, clearToast
        }}>
            {children}
        </ModalContext.Provider>
    );
}

export function useModal() {
    const context = useContext(ModalContext);
    if (!context) throw new Error('useModal must be used within ModalProvider');
    return context;
}
