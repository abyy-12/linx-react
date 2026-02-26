class RentalCart {
    constructor() {
        this.cart = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartBadge();
        this.setupEventListeners();
    }

    // Load cart from localStorage
    loadCart() {
        try {
            const saved = localStorage.getItem('rentalCart');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading cart:', e);
            return [];
        }
    }

    // Save cart to localStorage
    saveCart() {
        try {
            localStorage.setItem('rentalCart', JSON.stringify(this.cart));
            this.updateCartBadge();
        } catch (e) {
            console.error('Error saving cart:', e);
        }
    }

    // Add item to cart
    addItem(item) {
        const { id, name, category, price, image, brand, specs } = item;
        const { quantity, startDate, endDate } = item.rentalDetails;

        // Validate dates
        if (!startDate || !endDate) {
            alert('Please select both start and end dates');
            return false;
        }

        if (new Date(endDate) < new Date(startDate)) {
            alert('End date must be after start date');
            return false;
        }

        if (quantity < 1) {
            alert('Quantity must be at least 1');
            return false;
        }

        // Check if item already exists with same dates
        const existingIndex = this.cart.findIndex(
            cartItem => cartItem.id === id &&
                cartItem.startDate === startDate &&
                cartItem.endDate === endDate
        );

        if (existingIndex > -1) {
            // Update quantity if same item with same dates
            this.cart[existingIndex].quantity += quantity;
        } else {
            // Add new item
            const rentalDays = this.calculateDays(startDate, endDate);
            const cartItem = {
                id,
                name,
                category,
                brand: brand || '',
                specs: specs || {},
                image: image || '',
                price: price || 0,
                quantity,
                startDate,
                endDate,
                rentalDays,
                subtotal: (price || 0) * rentalDays * quantity
            };
            this.cart.push(cartItem);
        }

        this.saveCart();
        this.updateCartBadge();
        this.showSuccessMessage();
        return true;
    }

    // Remove item from cart
    removeItem(index) {
        if (index >= 0 && index < this.cart.length) {
            this.cart.splice(index, 1);
            this.saveCart();
            this.updateCartBadge();
            this.renderCart();
            return true;
        }
        return false;
    }

    // Update item quantity
    updateQuantity(index, newQuantity) {
        if (index >= 0 && index < this.cart.length && newQuantity > 0) {
            this.cart[index].quantity = newQuantity;
            this.cart[index].rentalDays = this.calculateDays(
                this.cart[index].startDate,
                this.cart[index].endDate
            );
            this.cart[index].subtotal =
                this.cart[index].price *
                this.cart[index].rentalDays *
                this.cart[index].quantity;
            this.saveCart();
            this.updateCartBadge();
            return true;
        }
        return false;
    }

    // Update item dates
    updateDates(index, startDate, endDate) {
        if (index >= 0 && index < this.cart.length) {
            if (new Date(endDate) < new Date(startDate)) {
                alert('End date must be after start date');
                return false;
            }
            this.cart[index].startDate = startDate;
            this.cart[index].endDate = endDate;
            this.cart[index].rentalDays = this.calculateDays(startDate, endDate);
            this.cart[index].subtotal =
                this.cart[index].price *
                this.cart[index].rentalDays *
                this.cart[index].quantity;
            this.saveCart();
            this.updateCartBadge();
            return true;
        }
        return false;
    }

    // Calculate rental days
    calculateDays(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays + 1; // Include both start and end days
    }

    // Get cart total
    getTotal() {
        return this.cart.reduce((sum, item) => sum + item.subtotal, 0);
    }

    // Get cart item count
    getItemCount() {
        return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    // Update cart badge
    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        const count = this.getItemCount();
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    // Show success message
    showSuccessMessage() {
        // Remove existing message if any
        const existingMessage = document.querySelector('.cart-success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const message = document.createElement('div');
        message.className = 'cart-success-message';
        message.innerHTML = '<i class="fas fa-check-circle"></i> Item added to cart successfully!';
        document.body.appendChild(message);

        // Show message
        setTimeout(() => {
            message.classList.add('show');
        }, 10);

        // Hide and remove message after 2 seconds
        setTimeout(() => {
            message.classList.remove('show');
            setTimeout(() => {
                if (message.parentNode) {
                    message.remove();
                }
            }, 300);
        }, 2000);
    }

    // Setup event listeners
    setupEventListeners() {
        console.log('Setting up cart event listeners');
        const cartIcon = document.getElementById('cartIcon');
        if (cartIcon) {
            console.log('Cart icon found');
            cartIcon.addEventListener('click', (e) => {
                console.log('Cart icon clicked');
                e.preventDefault();
                this.openCart();
            });
        } else {
            console.error('Cart icon NOT found');
        }

        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            console.log('Cart modal found');
            const closeBtn = document.getElementById('cartClose');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.closeCart());
            }
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    this.closeCart();
                }
            });
        } else {
            console.error('Cart modal NOT found');
        }
    }

    // Open cart modal
    openCart() {
        console.log('openCart called');
        const modal = document.getElementById('cartModal');
        if (modal) {
            console.log('Modal element found, setting display flex');
            this.renderCart();
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            // Force z-index just in case
            modal.style.zIndex = '9999';
        } else {
            console.error('Modal element not found in openCart');
        }
    }

    // Close cart modal
    closeCart() {
        const modal = document.getElementById('cartModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // Render cart
    renderCart() {
        const cartContent = document.getElementById('cartContent');
        const cartTotal = document.getElementById('cartTotal');

        if (!cartContent) return;

        if (this.cart.length === 0) {
            cartContent.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Start adding items to your rental cart</p>
                    <button class="btn-primary" onclick="rentalCart.closeCart()">
                        <i class="fas fa-arrow-left"></i> Continue Browsing
                    </button>
                </div>
                </div>
            `;
            if (cartTotal) cartTotal.style.display = 'none';
            return;
        }

        let html = '<div class="cart-items">';
        this.cart.forEach((item, index) => {
            html += `
                <div class="cart-item" data-index="${index}">
                    <div class="cart-item-image">
                        <img src="${item.image || 'https://via.placeholder.com/150'}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="cart-item-category">${this.getCategoryLabel(item.category)}</p>
                        ${item.brand ? `<p class="cart-item-brand"><strong>Brand:</strong> ${item.brand}</p>` : ''}
                    </div>
                    <div class="cart-item-controls">
                        <div class="quantity-control">
                            <label>Quantity:</label>
                            <div class="quantity-input-group">
                                <button class="qty-btn" onclick="rentalCart.decreaseQuantity(${index})">-</button>
                                <input type="number" value="${item.quantity}" min="1" 
                                    onchange="rentalCart.updateQuantityInput(${index}, this.value)" 
                                    class="qty-input">
                                <button class="qty-btn" onclick="rentalCart.increaseQuantity(${index})">+</button>
                            </div>
                        </div>
                        <div class="date-control">
                            <label>Start Date:</label>
                            <input type="date" value="${item.startDate}" 
                                onchange="rentalCart.updateStartDate(${index}, this.value)"
                                class="date-input" min="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="date-control">
                            <label>End Date:</label>
                            <input type="date" value="${item.endDate}" 
                                onchange="rentalCart.updateEndDate(${index}, this.value)"
                                class="date-input" min="${item.startDate}">
                        </div>
                        <div class="cart-item-info">
                            <span><strong>Days:</strong> ${item.rentalDays}</span>
                        </div>
                        <button class="btn-remove" onclick="rentalCart.removeItem(${index})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            `;
        });
        html += '</div>';

        cartContent.innerHTML = html;

        // Total display removed
        if (cartTotal) {
            cartTotal.style.display = 'none';
        }
    }

    // Quantity control methods
    increaseQuantity(index) {
        this.updateQuantity(index, this.cart[index].quantity + 1);
        this.renderCart();
    }

    decreaseQuantity(index) {
        if (this.cart[index].quantity > 1) {
            this.updateQuantity(index, this.cart[index].quantity - 1);
            this.renderCart();
        }
    }

    updateQuantityInput(index, value) {
        const qty = parseInt(value) || 1;
        this.updateQuantity(index, qty);
        this.renderCart();
    }

    // Date control methods
    updateStartDate(index, startDate) {
        this.updateDates(index, startDate, this.cart[index].endDate);
        this.renderCart();
    }

    updateEndDate(index, endDate) {
        this.updateDates(index, this.cart[index].startDate, endDate);
        this.renderCart();
    }

    // Get category label
    getCategoryLabel(category) {
        const labels = {
            'forklift': 'Forklifts',
            'bulldozer': 'Bulldozers',
            'crane': 'Cranes',
            'excavator': 'Excavators',
            'backhoe': 'Backhoe Loaders',
            'skidsteer': 'Skid Steer Loaders',
            'motor-grader': 'Motor Graders',
            'telehandler': 'Telehandlers',
            'compactor': 'Compactors',
            'roller': 'Rollers',
            'mixer': 'Mixers',
            'generator': 'Generators',
            'compressor': 'Compressors',
            'dump-truck': 'Dump Trucks',
            'all': 'General Equipment'
        };
        return labels[category] || category.toUpperCase();
    }

    // Clear cart
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartBadge();
        this.renderCart();
    }

    // Checkout functionality
    async checkout() {
        if (!this.cart || this.getItemCount() === 0) {
            alert('Your cart is empty');
            return;
        }

        const checkoutForm = document.getElementById('cartCheckoutForm');
        const nameInput = document.getElementById('cartCustomerName');
        const phoneInput = document.getElementById('cartCustomerPhone');
        const emailInput = document.getElementById('cartCustomerEmail');

        if (!checkoutForm || !nameInput || !phoneInput || !emailInput) {
            // Fallback for pages without the form yet
            const cartItemsText = this.cart.map(item =>
                `- ${item.name} (Qty: ${item.quantity}, Days: ${item.rentalDays})`
            ).join('\n');
            alert('Rental Inquiry:\n\n' + cartItemsText + '\n\nPlease use the main homepage for full checkout with contact details.');
            return;
        }

        // If form is not visible, show it and return
        if (checkoutForm.style.display === 'none') {
            checkoutForm.style.display = 'block';
            if (nameInput) nameInput.focus();

            // Change button text to confirm
            const checkoutBtn = document.querySelector('#cartModal .btn-primary');
            if (checkoutBtn) {
                checkoutBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Rental Inquiry';
            }
            return;
        }

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const email = emailInput.value.trim();

        if (!name || !phone || !email) {
            alert('Please provide your name, phone number, and email.');
            return;
        }

        // Simple email validation
        if (!email.includes('@') || !email.includes('.')) {
            alert('Please enter a valid email address.');
            return;
        }

        // Change button state
        const checkoutBtn = document.querySelector('#cartModal .btn-primary');
        const originalBtnHtml = checkoutBtn ? checkoutBtn.innerHTML : '';
        if (checkoutBtn) {
            checkoutBtn.disabled = true;
            checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        }

        // Format cart items for the message
        const cartItemsText = this.cart.map(item =>
            `- ${item.name} (Qty: ${item.quantity}, Days: ${item.rentalDays}, Dates: ${item.startDate} to ${item.endDate})`
        ).join('\n');

        const message = `Rental Inquiry from Cart:\n\n${cartItemsText}`;

        // Extract detailed info for admin columns
        const equipmentNames = this.cart.map(item => `${item.name} (x${item.quantity})`).join(', ');

        // Find overall start and end dates
        const startDates = this.cart.map(item => new Date(item.startDate));
        const endDates = this.cart.map(item => new Date(item.endDate));

        const minStartDate = new Date(Math.min(...startDates)).toISOString().split('T')[0];
        const maxEndDate = new Date(Math.max(...endDates)).toISOString().split('T')[0];

        // Prepare form data
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('service', 'Cart Rental Inquiry');
        formData.append('message', message);
        formData.append('equipment_list', equipmentNames);
        formData.append('start_date', minStartDate);
        formData.append('end_date', maxEndDate);

        try {
            const response = await fetch('submit_quote.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                alert('Your rental inquiry has been submitted successfully! We will contact you soon.');
                this.clearCart();
                this.closeCart();

                // Reset form for next time
                checkoutForm.style.display = 'none';
                nameInput.value = '';
                phoneInput.value = '';
                emailInput.value = '';
                if (checkoutBtn) checkoutBtn.innerHTML = '<i class="fas fa-check"></i> Proceed to Checkout';
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            console.error('Error submitting inquiry:', error);
            alert('There was an error submitting your request. Please try again.');
        } finally {
            if (checkoutBtn) {
                checkoutBtn.disabled = false;
                // The text is already reset in success, but if failure, we might want to reset it too
                // or keep it as "Submit" for retry.
            }
        }
    }
}

// Initialize cart when DOM is ready
let rentalCart;
document.addEventListener('DOMContentLoaded', () => {
    rentalCart = new RentalCart();
});

// Global function to add item to cart (called from equipment cards)
function addToCart(itemData) {
    if (!rentalCart) {
        rentalCart = new RentalCart();
    }

    const success = rentalCart.addItem(itemData);
    if (success) {
        // Success message is shown by the cart class
        // Optionally open cart after a short delay
        setTimeout(() => {
            if (rentalCart) {
                rentalCart.openCart();
            }
        }, 1000);
    }
}

// Make cart functions globally accessible
window.rentalCart = rentalCart;
window.addToCart = addToCart;
window.checkout = () => rentalCart.checkout();


