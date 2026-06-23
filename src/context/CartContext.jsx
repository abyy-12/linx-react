import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';

const CartContext = createContext();

function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
}

function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const { item } = action.payload;
            const { id, name, category, price, image, brand, specs, rentalDetails } = item;
            const { quantity, startDate, endDate } = rentalDetails;

            const existingIndex = state.findIndex(
                cartItem => cartItem.id === id && cartItem.startDate === startDate && cartItem.endDate === endDate
            );

            if (existingIndex > -1) {
                const newState = [...state];
                newState[existingIndex] = {
                    ...newState[existingIndex],
                    quantity: newState[existingIndex].quantity + quantity
                };
                return newState;
            }

            const rentalDays = calculateDays(startDate, endDate);
            return [...state, {
                id, name, category, brand: brand || '', specs: specs || {},
                image: image || '', price: price || 0,
                quantity, startDate, endDate, rentalDays,
                subtotal: (price || 0) * rentalDays * quantity
            }];
        }
        case 'REMOVE_ITEM':
            return state.filter((_, index) => index !== action.payload.index);

        case 'UPDATE_QUANTITY': {
            const { index, quantity } = action.payload;
            if (index < 0 || index >= state.length || quantity < 1) return state;
            const newState = [...state];
            const item = { ...newState[index], quantity };
            item.rentalDays = calculateDays(item.startDate, item.endDate);
            item.subtotal = item.price * item.rentalDays * item.quantity;
            newState[index] = item;
            return newState;
        }
        case 'UPDATE_DATES': {
            const { index, startDate, endDate } = action.payload;
            if (index < 0 || index >= state.length) return state;
            const newState = [...state];
            const rentalDays = calculateDays(startDate, endDate);
            newState[index] = {
                ...newState[index],
                startDate, endDate, rentalDays,
                subtotal: newState[index].price * rentalDays * newState[index].quantity
            };
            return newState;
        }
        case 'CLEAR_CART':
            return [];
        case 'LOAD_CART':
            return action.payload;
        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [cart, dispatch] = useReducer(cartReducer, [], () => {
        try {
            const saved = localStorage.getItem('rentalCart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('rentalCart', JSON.stringify(cart));
    }, [cart]);

    const addItem = useCallback((item) => {
        const { startDate, endDate } = item.rentalDetails;
        if (!startDate || !endDate) { alert('Please select both start and end dates'); return false; }
        if (new Date(endDate) < new Date(startDate)) { alert('End date must be after start date'); return false; }
        if (item.rentalDetails.quantity < 1) { alert('Quantity must be at least 1'); return false; }
        dispatch({ type: 'ADD_ITEM', payload: { item } });
        return true;
    }, []);

    const removeItem = useCallback((index) => {
        dispatch({ type: 'REMOVE_ITEM', payload: { index } });
    }, []);

    const updateQuantity = useCallback((index, quantity) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } });
    }, []);

    const updateDates = useCallback((index, startDate, endDate) => {
        if (new Date(endDate) < new Date(startDate)) { alert('End date must be after start date'); return; }
        dispatch({ type: 'UPDATE_DATES', payload: { index, startDate, endDate } });
    }, []);

    const clearCart = useCallback(() => {
        dispatch({ type: 'CLEAR_CART' });
    }, []);

    const getItemCount = useCallback(() => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    }, [cart]);

    const getTotal = useCallback(() => {
        return cart.reduce((sum, item) => sum + item.subtotal, 0);
    }, [cart]);

    const getCategoryLabel = useCallback((category) => {
        const labels = {
            'forklift': 'Forklifts', 'bulldozer': 'Bulldozers', 'crane': 'Cranes',
            'excavator': 'Excavators', 'backhoe': 'Backhoe Loaders', 'skidsteer': 'Skid Steer Loaders',
            'motor-grader': 'Motor Graders', 'telehandler': 'Telehandlers', 'compactor': 'Compactors',
            'roller': 'Rollers', 'mixer': 'Mixers', 'generator': 'Generators',
            'compressor': 'Compressors', 'dump-truck': 'Dump Trucks', 'all': 'General Equipment',
            'heavy-equipment': 'Heavy Equipment', 'transport': 'Transport Services',
            'vehicle-rental': 'Vehicle Rentals', 'staff-transport': 'Staff Transportation'
        };
        return labels[category] || (category ? category.toUpperCase() : 'Equipment');
    }, []);

    return (
        <CartContext.Provider value={{
            cart, addItem, removeItem, updateQuantity, updateDates,
            clearCart, getItemCount, getTotal, getCategoryLabel
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within CartProvider');
    return context;
}
