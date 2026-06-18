
// DOM Elements
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const inquiryBtn = document.getElementById('inquiryBtn');
const inquiryModal = document.getElementById('inquiryModal');
const modalClose = document.getElementById('modalClose');
const quickInquiryForm = document.getElementById('quickInquiryForm');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const ctaQuoteBtn = document.getElementById('ctaQuoteBtn');
const searchSuggestions = document.getElementById('searchSuggestions');
const contactForm = document.getElementById('contactForm');

// Search suggestions data - UPDATED WITH NEW EQUIPMENT
const searchData = {
    equipment: [
        'Mobile Cranes',
        'Forklifts',
        'Manlifts (Scissor & Boom Lifts)',
        'Spider Lifts',
        'Boom Trucks (Hiab)',
        'Bobcats',
        'Skid Steer Loaders',
        'Wheel Loaders',
        'Backhoe Loaders',
        'Graders',
        'Rollers & Compactors'
    ],
    transport: [
        'Flatbed Trailers',
        'Low-Bed Trailers',
        'Heavy-Duty Trailers',
        'Large-Capacity Tipper Trucks',
        'Sweet Water Supply',
        'Salt Water Supply',
        'Irrigation Water Supply',
        'Drainage Water Removal'
    ],
    vehicles: [
        'Vehicle Rentals',
        'Staff Transportation',
        'Passenger Cars',
        'SUVs',
        'Minibuses',
        'Coasters'
    ],
    services: [
        'Heavy Equipment Rental',
        'Transportation Services',
        'Water Supply Services',
        'Staff Transportation',
        'Vehicle Rentals'
    ]
};

// Category catalog data - UPDATED TO MATCH ACTUAL EQUIPMENT
const categoryCatalog = {
    heavyEquipment: {
        name: 'Heavy Equipment',
        icon: 'fa-helmet-safety',
        keywords: ['heavy equipment', 'crane', 'forklift', 'manlift', 'loader', 'grader', 'roller', 'bobcat'],
        filter: 'heavy-equipment',
        page: 'equipment.html?filter=heavy-equipment'
    },
    transport: {
        name: 'Transport Services',
        icon: 'fa-truck-moving',
        keywords: ['transport', 'trailer', 'tipper', 'water supply', 'flatbed', 'low-bed', 'drainage'],
        filter: 'transport',
        page: 'equipment.html?filter=transport'
    },
    vehicleRental: {
        name: 'Vehicle Rentals',
        icon: 'fa-car-alt',
        keywords: ['vehicle', 'car', 'suv', 'pickup', 'rental'],
        filter: 'vehicle-rental',
        page: 'equipment.html?filter=vehicle-rental'
    },
    staffTransport: {
        name: 'Staff Transportation',
        icon: 'fa-users',
        keywords: ['staff', 'bus', 'minibus', 'coaster', 'passenger'],
        filter: 'staff-transport',
        page: 'equipment.html?filter=staff-transport'
    }
};

// Equipment type mapping for search
const equipmentTypeMapping = {
    'crane': ['crane', 'lifting', 'boom', 'tower', 'hoist', 'aerial'],
    'excavator': ['excavator', 'digger', 'loader', 'backhoe', 'earth', 'dozer'],
    'bulldozer': ['bulldozer', 'dozer', 'grader', 'earth mover'],
    'forklift': ['forklift', 'lift truck', 'pallet'],
    'dump-truck': ['truck', 'hauler', 'dumper', 'transport', 'vehicle', 'lorry'],
    'rental-vehicles': ['rental vehicles', 'mini truck', 'pickup', 'tipper', 'dumper', 'trailer truck', 'rental vehicle'],
    'construction-materials': ['construction materials', 'gutch sand', 'gravel', 'aggregate', 'road base', 'sand', 'materials'],
    'compactor': ['compactor', 'roller', 'rammer', 'plate', 'vibratory'],
    'generator': ['generator', 'power', 'genset', 'electricity'],
    'compressor': ['compressor', 'air', 'pneumatic'],
    'mixer': ['mixer', 'concrete', 'cement'],
    'telehandler': ['telehandler', 'handler', 'reach'],
    'skidsteer': ['skid steer', 'skidsteer', 'compact loader'],
    'motor-grader': ['grader', 'motor grader', 'road grader'],
    'backhoe': ['backhoe', 'back hoe']
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    setupSmoothScroll();
    setupScrollAnimations();

    // Add scroll effect to navbar
    window.addEventListener('scroll', handleNavScroll);

    // Build category sections if on homepage
    if (document.getElementById('categoryGrid')) {
        buildCategorySections();
    }
});

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking a link
    if (navLinks) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    toggleMobileMenu();
                }
            });
        });
    }

    // Inquiry modal
    if (inquiryBtn) {
        inquiryBtn.addEventListener('click', openInquiryModal);
    }

    if (ctaQuoteBtn) {
        ctaQuoteBtn.addEventListener('click', openInquiryModal);
    }

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            closeInquiryModal();
            // Restore original select options
            const serviceSelect = document.getElementById('serviceSelect');
            if (serviceSelect && serviceSelect.dataset.original) {
                serviceSelect.innerHTML = serviceSelect.dataset.original;
            }
        });
    }

    // Close modal when clicking outside
    if (inquiryModal) {
        inquiryModal.addEventListener('click', (e) => {
            if (e.target === inquiryModal) {
                closeInquiryModal();
                // Restore original select options
                const serviceSelect = document.getElementById('serviceSelect');
                if (serviceSelect && serviceSelect.dataset.original) {
                    serviceSelect.innerHTML = serviceSelect.dataset.original;
                }
            }
        });
    }

    // Form submission
    if (quickInquiryForm) {
        quickInquiryForm.addEventListener('submit', handleFormSubmit);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('focus', showSearchSuggestions);
        searchInput.addEventListener('input', handleSearchInput);
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    // Close suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (searchSuggestions && !e.target.closest('.search-section') && !e.target.closest('.search-suggestions') && !e.target.closest('.hero-search-container') && !e.target.closest('.search-suggestions-modern')) {
            hideSearchSuggestions();
        }
    });
}

// Build category sections
function buildCategorySections() {
    const categoryGrid = document.getElementById('categoryGrid');

    if (!categoryGrid) return;

    categoryGrid.innerHTML = '';

    Object.entries(categoryCatalog).forEach(([key, item]) => {
        const card = document.createElement('div');
        card.className = 'catalog-card';
        card.dataset.key = key;

        card.innerHTML = `
            <div class="catalog-icon">
                <i class="fa-solid ${item.icon}"></i>
            </div>
            <h3>${item.name}</h3>
        `;

        card.addEventListener('click', () => {
            // Redirect to dedicated category page
            window.location.href = item.page || `equipment.html?filter=${item.filter}`;
        });

        categoryGrid.appendChild(card);
    });
}

// Mobile Menu
function toggleMobileMenu() {
    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    }
}

// Smooth Scroll - No underlines on scroll
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.startsWith('#')) {
                e.preventDefault();

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Navbar Scroll Effect
function handleNavScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.height = '60px';
        } else {
            navbar.style.boxShadow = 'var(--shadow)';
            navbar.style.height = '70px';
        }
    }
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToObserve = document.querySelectorAll('.catalog-card, .fleet-card, .feature-item, .service-card, .value-card, .equipment-preview-card');
    elementsToObserve.forEach(el => {
        if (el) observer.observe(el);
    });
}

// Search Functions
function showSearchSuggestions() {
    if (!searchSuggestions) return;
    // Don't show suggestions on focus alone — wait for first letter
}

function hideSearchSuggestions() {
    if (!searchSuggestions) return;
    searchSuggestions.classList.remove('active');
}

function handleSearchInput(e) {
    const query = e.target.value.trim();

    if (query.length > 0) {
        filterSuggestions(query);
    } else {
        hideSearchSuggestions();
    }
}

function filterSuggestions(query) {
    if (!searchSuggestions) return;

    const queryLower = query.toLowerCase();
    const allSuggestions = generateSuggestions();

    const filtered = allSuggestions.filter(suggestion =>
        suggestion.text.toLowerCase().includes(queryLower) ||
        suggestion.category.toLowerCase().includes(queryLower)
    );

    if (filtered.length > 0) {
        renderSuggestions(filtered.slice(0, 8));
        searchSuggestions.classList.add('active');
    } else {
        renderNoResults(query);
    }
}

function generateSuggestions() {
    const suggestions = [];

    // Add equipment
    if (searchData.equipment) {
        searchData.equipment.forEach(item => {
            suggestions.push({
                text: item,
                category: 'Heavy Equipment',
                icon: 'fas fa-tools',
                type: 'equipment'
            });
        });
    }

    // Add transport
    if (searchData.transport) {
        searchData.transport.forEach(item => {
            suggestions.push({
                text: item,
                category: 'Transport',
                icon: 'fas fa-truck-moving',
                type: 'transport'
            });
        });
    }

    // Add vehicles
    if (searchData.vehicles) {
        searchData.vehicles.forEach(item => {
            suggestions.push({
                text: item,
                category: 'Vehicles',
                icon: 'fas fa-car',
                type: 'vehicles'
            });
        });
    }

    // Add services
    if (searchData.services) {
        searchData.services.forEach(item => {
            suggestions.push({
                text: item,
                category: 'Services',
                icon: 'fas fa-concierge-bell',
                type: 'services'
            });
        });
    }

    return suggestions;
}

function renderSuggestions(suggestions) {
    if (!searchSuggestions) return;

    searchSuggestions.innerHTML = '';

    // Use modern class if the modern container exists
    const isModern = searchSuggestions.classList.contains('search-suggestions-modern') || searchSuggestions.id === 'searchSuggestions';

    suggestions.forEach(suggestion => {
        const item = document.createElement('div');
        item.className = isModern ? 'search-suggestion-item-modern' : 'search-suggestion-item';
        item.innerHTML = `
            <i class="${suggestion.icon}"></i>
            <span class="${isModern ? 'suggestion-text-modern' : 'suggestion-text'}">${suggestion.text}</span>
            <span class="${isModern ? 'suggestion-category-modern' : 'suggestion-category'}">${suggestion.category}</span>
        `;

        item.addEventListener('click', () => {
            if (searchInput) searchInput.value = suggestion.text;
            performSearch();
            hideSearchSuggestions();
        });

        searchSuggestions.appendChild(item);
    });
}

function renderNoResults(query) {
    if (!searchSuggestions) return;

    searchSuggestions.innerHTML = `
        <div class="search-suggestion-item no-results">
            <i class="fas fa-search"></i>
            <span class="suggestion-text">No results found for "${query}"</span>
        </div>
    `;
    searchSuggestions.classList.add('active');
}

// Search routing - UPDATED WITH BETTER FILTERING
function routeSearchQuery(query) {
    const normalized = query.toLowerCase();

    // First check for direct equipment matches
    for (const [filter, keywords] of Object.entries(equipmentTypeMapping)) {
        if (keywords.some(keyword => normalized.includes(keyword))) {
            window.location.href = `equipment.html?filter=${filter}`;
            return;
        }
    }

    // Check category catalog
    const matchedCategory = Object.entries(categoryCatalog).find(([key, item]) =>
        item.name.toLowerCase().includes(normalized) ||
        item.keywords.some(k => normalized.includes(k))
    );

    if (matchedCategory) {
        window.location.href = `equipment.html?filter=${matchedCategory[1].filter}`;
        return;
    }

    // Check search data
    if (searchData.equipment.some(item => item.toLowerCase().includes(normalized))) {
        window.location.href = 'equipment.html';
        return;
    }

    if (searchData.vehicles && searchData.vehicles.some(item => item.toLowerCase().includes(normalized))) {
        window.location.href = 'equipment.html?filter=rental-vehicles';
        return;
    }

    if (searchData.materials.some(item => item.toLowerCase().includes(normalized))) {
        window.location.href = 'equipment.html?filter=construction-materials';
        return;
    }

    if (searchData.services.some(item => item.toLowerCase().includes(normalized))) {
        window.location.href = 'services.html';
        return;
    }

    // Default to all equipment
    window.location.href = 'equipment.html';
}

function performSearch() {
    if (searchInput) {
        const query = searchInput.value.trim();
        if (query) {
            routeSearchQuery(query);
        }
        hideSearchSuggestions();
    }
}

// Inquiry Modal
function openInquiryModal() {
    if (inquiryModal) {
        inquiryModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeInquiryModal() {
    if (inquiryModal) {
        inquiryModal.style.display = 'none';
        document.body.style.overflow = 'auto';

        // Reset form
        if (quickInquiryForm) {
            quickInquiryForm.reset();
        }
    }
}

// Generic Success Modal
function showSuccessModal(title, message) {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.6)';
    overlay.style.zIndex = '10000';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.backdropFilter = 'blur(4px)';
    
    const modal = document.createElement('div');
    modal.style.backgroundColor = 'white';
    modal.style.padding = '40px';
    modal.style.borderRadius = '16px';
    modal.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
    modal.style.textAlign = 'center';
    modal.style.maxWidth = '400px';
    modal.style.width = '90%';
    modal.style.animation = 'fadeInUp 0.3s ease-out';
    
    modal.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 4rem; color: #10B981; margin-bottom: 20px;"></i>
        <h3 style="font-size: 1.5rem; color: #111827; margin-bottom: 12px; font-family: 'Montserrat', sans-serif;">${title}</h3>
        <p style="color: #4B5563; font-size: 1rem; margin-bottom: 24px; line-height: 1.5; font-family: 'Poppins', sans-serif;">${message.replace(/\n/g, '<br>')}</p>
        <button id="closeSuccessBtn" style="background-color: #A01516; color: white; border: none; padding: 12px 30px; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background-color 0.3s; font-family: 'Poppins', sans-serif;">OK</button>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    const closeBtn = modal.querySelector('#closeSuccessBtn');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(overlay);
    });
}

// Form Submission - Quote/Inquiry form
function handleFormSubmit(e) {
    e.preventDefault();

    const submitBtn = e.target.querySelector('.btn-submit');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(e.target);

        fetch('/api/quote', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                console.log('[Quote Form] Response:', data);
                if (data.success) {
                    showSuccessModal('Success!', 'Thank you for your inquiry!\n\nOur team will contact you within 24 hours.');
                    e.target.reset();
                    if (e.target === quickInquiryForm) {
                        closeInquiryModal();
                    }
                } else {
                    alert('Error: ' + (data.message || 'Something went wrong'));
                }
            })
            .catch(error => {
                console.error('[Quote Form] Error:', error);
                alert('An error occurred. Please try again.');
            })
            .finally(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
    }
}

// Contact Page Form Submission with Basic Validation
function handleContactFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const phoneInput = form.querySelector('input[name="phone"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const successBox = document.getElementById('contactSuccess');
    const submitBtn = form.querySelector('.btn-submit');

    // Clear previous errors
    form.querySelectorAll('.field-error').forEach(el => {
        el.textContent = '';
    });
    if (successBox) {
        successBox.textContent = '';
        successBox.classList.remove('show');
    }

    let hasError = false;

    if (!nameInput.value.trim()) {
        const errorEl = nameInput.parentElement.querySelector('.field-error');
        if (errorEl) errorEl.textContent = 'Please enter your full name.';
        hasError = true;
    }

    const emailValue = emailInput.value.trim();
    if (!emailValue) {
        const errorEl = emailInput.parentElement.querySelector('.field-error');
        if (errorEl) errorEl.textContent = 'Please enter your email address.';
        hasError = true;
    } else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailValue)) {
            const errorEl = emailInput.parentElement.querySelector('.field-error');
            if (errorEl) errorEl.textContent = 'Please enter a valid email address.';
            hasError = true;
        }
    }

    const phoneValue = phoneInput.value.trim();
    if (!phoneValue) {
        const errorEl = phoneInput.parentElement.querySelector('.field-error');
        if (errorEl) errorEl.textContent = 'Please enter your phone number.';
        hasError = true;
    } else {
        const phonePattern = /^[0-9+\-\s()]{6,}$/;
        if (!phonePattern.test(phoneValue)) {
            const errorEl = phoneInput.parentElement.querySelector('.field-error');
            if (errorEl) errorEl.textContent = 'Please enter a valid phone number.';
            hasError = true;
        }
    }

    if (!messageInput.value.trim()) {
        const errorEl = messageInput.parentElement.querySelector('.field-error');
        if (errorEl) errorEl.textContent = 'Please describe your project or inquiry.';
        hasError = true;
    }

    if (hasError) {
        return;
    }

    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(form);

        fetch('/api/contact', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                console.log('[Contact Form] Response:', data);
                if (data.success) {
                    form.reset();
                    if (successBox) {
                        successBox.textContent = 'Thank you for reaching out. Our team will contact you within 24 hours.';
                        successBox.classList.add('show');
                    } else {
                        showSuccessModal('Success!', 'Thank you for reaching out.\n\nOur team will contact you within 24 hours.');
                    }
                } else {
                    alert('Error: ' + (data.message || 'Something went wrong'));
                }
            })
            .catch(error => {
                console.error('[Contact Form] Error:', error);
                alert('An error occurred. Please try again.');
            })
            .finally(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
    }
}

// Enhanced Enquire function for fleet section
function enquire(type) {
    const equipmentNames = {
        trucks: 'Heavy Duty Trucks',
        excavators: 'Excavators & Loaders',
        materials: 'Construction Materials',
        vehicles: 'Rental Vehicles'
    };

    const equipmentName = equipmentNames[type] || 'Equipment';
    const inquiryModal = document.getElementById('inquiryModal');
    const serviceSelect = document.getElementById('serviceSelect');

    if (inquiryModal && serviceSelect) {
        // Save original options
        const originalHTML = serviceSelect.innerHTML;

        // Create new options with the equipment pre-selected
        serviceSelect.innerHTML = `
            <option value="" disabled>Select Service Required</option>
            <option value="${equipmentName}" selected>${equipmentName}</option>
            <option value="Heavy Equipment Rental">Heavy Equipment Rental</option>
            <option value="Transportation Services">Transportation Services</option>
            <option value="Road Materials Supply">Road Materials Supply</option>
            <option value="Waste Water Transport">Waste Water Transport</option>
            <option value="Multiple Services">Multiple Services</option>
        `;

        // Store the original HTML to restore later
        serviceSelect.dataset.original = originalHTML;

        // Open the modal
        inquiryModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Focus on the first input field
        const firstInput = inquiryModal.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

// ============================================
// APPLY PANEL FUNCTIONS (Career Page)
// ============================================
function openApplyPanel(jobTitle, jobType, requirements) {
    const overlay = document.getElementById('applyPanelOverlay');
    const titleEl = document.getElementById('applyJobTitle');
    const typeEl = document.getElementById('applyJobType');
    const listEl = document.getElementById('applyRequirementsList');
    const positionInput = document.getElementById('applyPosition');

    if (!overlay) return;

    // Populate job details
    if (titleEl) titleEl.textContent = jobTitle;
    if (typeEl) typeEl.textContent = jobType;
    if (positionInput) positionInput.value = jobTitle;

    // Populate requirements list
    if (listEl && Array.isArray(requirements)) {
        listEl.innerHTML = '';
        requirements.forEach(req => {
            const li = document.createElement('li');
            li.innerHTML = '<i class="fas fa-check-circle"></i> ' + req;
            listEl.appendChild(li);
        });
    }

    // Show the overlay
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeApplyPanel() {
    const overlay = document.getElementById('applyPanelOverlay');
    if (!overlay) return;

    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';

    // Reset the form
    const form = document.getElementById('applyForm');
    if (form) form.reset();
}

function handleApplySubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('.btn-submit');
    if (!submitBtn) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;

    const formData = new FormData(form);

    // Build a JSON body matching the API field names
    const payload = {
        full_name: (formData.get('fullName') || '').trim(),
        email: (formData.get('email') || '').trim(),
        phone: (formData.get('phone') || '').trim(),
        position: (formData.get('position') || '').trim(),
        experience: (formData.get('experience') || '').trim(),
        cover_letter: (formData.get('cover') || '').trim()
    };

    console.log('[Career Apply] Sending payload:', payload);

    fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => {
                    try {
                        const errData = JSON.parse(text);
                        throw new Error(errData.message || 'Server error (' + response.status + ')');
                    } catch (parseErr) {
                        throw new Error('Server error (' + response.status + '): ' + text.substring(0, 200));
                    }
                });
            }
            return response.json();
        })
        .then(result => {
            console.log('[Career Apply] Response:', result);
            if (result.success) {
                showSuccessModal('Application Submitted!', 'Thank you for your application.\n\nOur HR team will review your details and get back to you soon.');
                form.reset();
                closeApplyPanel();
            } else {
                alert('Error: ' + (result.message || 'Something went wrong. Please try again.'));
            }
        })
        .catch(error => {
            console.error('[Career Apply] Error:', error);
            alert('Error: ' + (error.message || 'An error occurred while submitting your application. Please try again.'));
        })
        .finally(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
}

// Also close apply panel when clicking outside the panel
document.addEventListener('click', function (e) {
    const overlay = document.getElementById('applyPanelOverlay');
    if (overlay && overlay.classList.contains('active') && e.target === overlay) {
        closeApplyPanel();
    }
});

// Add CSS for search suggestions
const style = document.createElement('style');
style.textContent = `
    .search-suggestions {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-lg);
        margin-top: 10px;
        max-height: 400px;
        overflow-y: auto;
        z-index: 1000;
        display: none;
        border: 1px solid var(--light-gray);
        animation: fadeIn 0.3s ease;
    }
   
    .search-suggestions.active {
        display: block;
    }
   
    .search-suggestion-item {
        padding: 15px 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 15px;
        transition: var(--transition);
        border-bottom: 1px solid var(--light);
    }
   
    .search-suggestion-item:last-child {
        border-bottom: none;
    }
   
    .search-suggestion-item:hover {
        background-color: var(--light);
    }
   
    .search-suggestion-item i {
        color: var(--secondary);
        font-size: 1.1rem;
        width: 20px;
        text-align: center;
    }
   
    .search-suggestion-item .suggestion-text {
        flex: 1;
        color: var(--dark);
        font-size: 1rem;
        font-weight: 500;
    }
   
    .search-suggestion-item .suggestion-category {
        font-size: 0.8rem;
        color: var(--gray);
        background-color: var(--light);
        padding: 4px 12px;
        border-radius: 12px;
        font-weight: 500;
    }
   
    .search-suggestion-item.no-results {
        color: var(--gray);
        cursor: default;
        text-align: center;
        justify-content: center;
    }
   
    .search-suggestion-item.no-results:hover {
        background-color: transparent;
    }
   
    /* Animation classes */
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
`;
document.head.appendChild(style);
// ============================================
// SEARCH FUNCTIONALITY - ADD TO END OF script.js
// ============================================

// Global equipment data for search (make sure equipmentItems is defined)
// If not, add this line at the top of script.js:
// let equipmentItems = [];

function performSearch(query) {
    if (!query.trim()) return;

    const searchTerm = query.toLowerCase().trim();

    // Find matching categories
    const matchingCategories = [
        { key: 'forklift', label: 'Forklifts' },
        { key: 'bulldozer', label: 'Bulldozers' },
        { key: 'crane', label: 'Cranes' },
        { key: 'excavator', label: 'Excavators' },
        { key: 'backhoe', label: 'Backhoe Loaders' },
        { key: 'skidsteer', label: 'Skid Steer Loaders' },
        { key: 'motor-grader', label: 'Motor Graders' },
        { key: 'telehandler', label: 'Telehandlers' },
        { key: 'compactor', label: 'Compactors' },
        { key: 'roller', label: 'Rollers' },
        { key: 'mixer', label: 'Mixers' },
        { key: 'generator', label: 'Generators' },
        { key: 'compressor', label: 'Compressors' },
        { key: 'dump-truck', label: 'Dump Trucks' }
    ].filter(filter =>
        filter.label.toLowerCase().includes(searchTerm) ||
        filter.key.toLowerCase().includes(searchTerm)
    );

    if (matchingCategories.length > 0) {
        // Redirect to equipment page with category filter
        const categoryKey = matchingCategories[0].key;
        window.location.href = `equipment.html?filter=${categoryKey}&search=${encodeURIComponent(searchTerm)}`;
    } else {
        // If no exact category match, do generic search
        window.location.href = `equipment.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

// Update search event listeners
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', function () {
            const query = searchInput.value.trim();
            if (query) {
                performSearch(query);
            }
        });

        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    performSearch(query);
                }
            }
        });
    }
});