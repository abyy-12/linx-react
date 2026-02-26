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
            document.querySelector(".btn-outline").addEventListener("click", function () {
                rentalCart.closeCart();
            });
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

        // Restore cart footer visibility (may have been hidden by checkout form)
        const cartFooter = document.querySelector('.cart-footer');
        if (cartFooter) cartFooter.style.display = '';
    }

    // Show checkout form with customer details fields
    showCheckoutForm() {
        if (!this.cart || this.cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        const cartContent = document.getElementById('cartContent');
        if (!cartContent) return;

        // Build equipment summary
        let equipmentSummary = '';
        this.cart.forEach((item, i) => {
            equipmentSummary += `
                <div style="display:flex; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid #eee;">
                    <div style="width:50px; height:50px; border-radius:8px; overflow:hidden; flex-shrink:0; background:#f5f5f5;">
                        <img src="${item.image || 'https://via.placeholder.com/50'}" alt="${item.name}" 
                            style="width:100%; height:100%; object-fit:cover;">
                    </div>
                    <div style="flex:1;">
                        <strong style="font-size:0.95rem;">${item.name}</strong>
                        <div style="font-size:0.82rem; color:#666; margin-top:2px;">
                            Qty: ${item.quantity} &bull; ${item.rentalDays} days 
                            (${item.startDate} to ${item.endDate})
                        </div>
                    </div>
                </div>
            `;
        });

        cartContent.innerHTML = `
            <div class="checkout-form-container" style="padding: 5px 0;">
                <div style="text-align:center; margin-bottom:20px;">
                    <i class="fas fa-clipboard-check" style="font-size:2rem; color:#8B0000;"></i>
                    <h3 style="margin:10px 0 5px; color:#1a1a2e; font-size:1.2rem;">Complete Your Rental Inquiry</h3>
                    <p style="color:#666; font-size:0.9rem;">Enter your details and we'll get back to you within 24 hours</p>
                </div>

                <div style="background:#f8f9fa; border-radius:10px; padding:15px; margin-bottom:20px;">
                    <h4 style="margin:0 0 10px; font-size:0.95rem; color:#555;">
                        <i class="fas fa-boxes" style="color:#8B0000; margin-right:6px;"></i>
                        Equipment Summary (${this.cart.length} item${this.cart.length > 1 ? 's' : ''})
                    </h4>
                    ${equipmentSummary}
                </div>

                <form id="cartCheckoutForm" onsubmit="rentalCart.submitCheckout(event)" style="display:flex; flex-direction:column; gap:14px;">
                    <div style="display:flex; flex-direction:column; gap:5px;">
                        <label style="font-weight:600; font-size:0.88rem; color:#333;">
                            <i class="fas fa-user" style="color:#8B0000; margin-right:5px;"></i> Full Name *
                        </label>
                        <input type="text" name="checkout_name" id="checkoutName" placeholder="Enter your full name" required
                            style="padding:12px 14px; border:1.5px solid #ddd; border-radius:8px; font-size:0.95rem; outline:none; transition:border 0.2s;"
                            onfocus="this.style.borderColor='#8B0000'" onblur="this.style.borderColor='#ddd'">
                    </div>
                    <div style="display:flex; flex-direction:column; gap:5px;">
                        <label style="font-weight:600; font-size:0.88rem; color:#333;">
                            <i class="fas fa-phone" style="color:#8B0000; margin-right:5px;"></i> Phone Number *
                        </label>
                        <input type="tel" name="checkout_phone" id="checkoutPhone" placeholder="+971 50 XXX XXXX" required
                            style="padding:12px 14px; border:1.5px solid #ddd; border-radius:8px; font-size:0.95rem; outline:none; transition:border 0.2s;"
                            onfocus="this.style.borderColor='#8B0000'" onblur="this.style.borderColor='#ddd'">
                    </div>
                    <div style="display:flex; flex-direction:column; gap:5px;">
                        <label style="font-weight:600; font-size:0.88rem; color:#333;">
                            <i class="fas fa-envelope" style="color:#8B0000; margin-right:5px;"></i> Email Address *
                        </label>
                        <input type="email" name="checkout_email" id="checkoutEmail" placeholder="you@example.com" required
                            style="padding:12px 14px; border:1.5px solid #ddd; border-radius:8px; font-size:0.95rem; outline:none; transition:border 0.2s;"
                            onfocus="this.style.borderColor='#8B0000'" onblur="this.style.borderColor='#ddd'">
                    </div>
                    <div style="display:flex; gap:10px; margin-top:6px;">
                        <button type="button" onclick="rentalCart.renderCart()" 
                            style="flex:1; padding:12px; background:#f0f0f0; color:#333; border:none; border-radius:8px; font-size:0.95rem; font-weight:600; cursor:pointer;">
                            <i class="fas fa-arrow-left"></i> Back to Cart
                        </button>
                        <button type="submit" id="checkoutSubmitBtn"
                            style="flex:2; padding:12px; background:#8B0000; color:white; border:none; border-radius:8px; font-size:0.95rem; font-weight:600; cursor:pointer; transition:background 0.2s;"
                            onmouseover="this.style.background='#a01010'" onmouseout="this.style.background='#8B0000'">
                            <i class="fas fa-paper-plane"></i> Submit Rental Inquiry
                        </button>
                    </div>
                </form>
            </div>
        `;

        // Hide the cart footer (total + buttons) while showing checkout form
        const cartFooter = document.querySelector('.cart-footer');
        if (cartFooter) cartFooter.style.display = 'none';
    }

    // Submit checkout form to backend
    submitCheckout(e) {
        e.preventDefault();

        const name = document.getElementById('checkoutName').value.trim();
        const phone = document.getElementById('checkoutPhone').value.trim();
        const email = document.getElementById('checkoutEmail').value.trim();
        const submitBtn = document.getElementById('checkoutSubmitBtn');

        if (!name || !phone || !email) {
            alert('Please fill in all fields');
            return;
        }

        // Build equipment list string
        const equipmentList = this.cart.map(item =>
            `${item.name} (Qty: ${item.quantity}, ${item.rentalDays} days: ${item.startDate} to ${item.endDate})`
        ).join('\n');

        // Get date range from cart items
        const startDates = this.cart.map(item => item.startDate).sort();
        const endDates = this.cart.map(item => item.endDate).sort().reverse();

        // Show loading
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('service', 'Cart Rental Inquiry');
        formData.append('message', `Rental inquiry for ${this.cart.length} equipment item(s)`);
        formData.append('equipment_list', equipmentList);
        formData.append('start_date', startDates[0] || '');
        formData.append('end_date', endDates[0] || '');

        fetch('/api/quote', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                console.log('[Cart Checkout] Response:', data);
                if (data.success) {
                    // Clear cart
                    this.clearCart();

                    // Show success in the cart modal
                    const cartContent = document.getElementById('cartContent');
                    if (cartContent) {
                        cartContent.innerHTML = `
                        <div style="text-align:center; padding:40px 20px;">
                            <i class="fas fa-check-circle" style="font-size:3rem; color:#28a745; margin-bottom:15px;"></i>
                            <h3 style="color:#1a1a2e; margin-bottom:10px;">Inquiry Submitted!</h3>
                            <p style="color:#666; font-size:0.95rem; margin-bottom:20px;">
                                Thank you, <strong>${name}</strong>! Our team will review your rental request and contact you at 
                                <strong>${phone}</strong> within 24 hours.
                            </p>
                            <button onclick="rentalCart.closeCart()" 
                                style="padding:12px 30px; background:#8B0000; color:white; border:none; border-radius:8px; font-size:1rem; font-weight:600; cursor:pointer;">
                                <i class="fas fa-times"></i> Close
                            </button>
                        </div>
                    `;
                    }
                    // Hide footer
                    const cartFooter = document.querySelector('.cart-footer');
                    if (cartFooter) cartFooter.style.display = 'none';
                } else {
                    alert('Error: ' + (data.message || 'Something went wrong'));
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            })
            .catch(error => {
                console.error('[Cart Checkout] Error:', error);
                alert('An error occurred. Please try again.');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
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
    }
}

// Initialize cart when DOM is ready
let rentalCart;
document.addEventListener('DOMContentLoaded', () => {
    rentalCart = new RentalCart();
});

// Global checkout function — called by "Proceed to Checkout" button
function checkout() {
    if (!rentalCart || rentalCart.getItemCount() === 0) {
        alert('Your cart is empty');
        return;
    }
    rentalCart.showCheckoutForm();
}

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
window.checkout = checkout;

