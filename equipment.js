// ============================================
// EQUIPMENT CATALOG - equipment.js
// ============================================

// Equipment type filters for equipment.html page
const equipmentTypeFilters = [
    { key: 'all', label: 'All Equipment' },
    { key: 'heavy-equipment', label: 'Heavy Equipment' },
    { key: 'transport', label: 'Transport Services' },
    { key: 'vehicle-rental', label: 'Vehicle Rentals' },
    { key: 'staff-transport', label: 'Staff Transportation' }
];

// Category filters for category pages
const categoryFilters = [
    { key: 'all', label: 'All Equipment' },
    { key: 'heavy-equipment', label: 'Heavy Equipment' },
    { key: 'transport', label: 'Transport Services' },
    { key: 'vehicle-rental', label: 'Vehicle Rentals' },
    { key: 'staff-transport', label: 'Staff Transportation' }
];

// Function to get equipment type from item
function getEquipmentTypeFromItem(item) {
    if (item.category) return item.category;
    return null;
}

const equipmentItems = [
    // ===== HEAVY EQUIPMENT RENTALS =====
    {
        id: 1,
        name: 'Mobile Cranes',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Heavy-duty mobile cranes for lifting operations on construction sites, available in multiple capacities from 25T to 200T.',
        specs: { capacity: '25-200T', boom: 'Up to 60m', drive: '6x6' },
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
        price: 5000
    },
    {
        id: 2,
        name: 'Forklifts',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Industrial forklifts for material handling, warehouse operations, and construction site logistics.',
        specs: { capacity: '2.5-10T', power: '60-120 HP', lift: '3-6m' },
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        price: 800
    },
    {
        id: 3,
        name: 'Manlifts (Scissor & Boom Lifts)',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Scissor lifts and boom lifts for elevated work access, maintenance, and construction at height.',
        specs: { height: '12-40m', capacity: '200-450 kg', type: 'Scissor/Boom' },
        image: 'https://images.unsplash.com/photo-1581094794329-c8112c4e5190?auto=format&fit=crop&w=800&q=80',
        price: 1200
    },
    {
        id: 4,
        name: 'Spider Lifts',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Compact tracked spider lifts for accessing confined spaces and indoor/outdoor elevated work.',
        specs: { height: '15-52m', weight: '2-5T', tracks: 'Rubber' },
        image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
        price: 1500
    },
    {
        id: 5,
        name: 'Boom Trucks (Hiab)',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Truck-mounted cranes (Hiab) for loading, unloading, and lifting heavy materials on-site.',
        specs: { capacity: '5-25T', boom: '8-18m', type: 'Truck-Mounted' },
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
        price: 2500
    },
    {
        id: 6,
        name: 'Bobcats',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Versatile compact loaders for site cleanup, grading, trenching, and material handling in tight spaces.',
        specs: { weight: '3-5T', power: '60-100 HP', lift: '1.2T' },
        image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
        price: 900
    },
    {
        id: 7,
        name: 'Skid Steer Loaders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Highly maneuverable skid steer loaders with attachment compatibility for diverse applications.',
        specs: { weight: '3-5T', power: '60-100 HP', lift: '1.5T' },
        image: 'https://images.unsplash.com/photo-1580901368919-7738efb0f228?auto=format&fit=crop&w=800&q=80',
        price: 950
    },
    {
        id: 8,
        name: 'Wheel Loaders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Front-end wheel loaders for bulk material handling, stockpiling, and loading trucks.',
        specs: { weight: '15-25T', power: '180-300 HP', bucket: '2-4 m\u00b3' },
        image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
        price: 3000
    },
    {
        id: 9,
        name: 'Backhoe Loaders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'All-purpose backhoe loaders for excavation, trenching, loading, and utility work.',
        specs: { weight: '7-10T', power: '90-110 HP', bucket: '1.0 m\u00b3' },
        image: 'https://images.unsplash.com/photo-1631467455355-18ebe6db1fae?auto=format&fit=crop&w=800&q=80',
        price: 1200
    },
    {
        id: 10,
        name: 'Graders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Motor graders for road construction, grading, and leveling. Precise blade control for fine finishing.',
        specs: { weight: '15-20T', power: '180-250 HP', blade: '3.7m' },
        image: 'https://images.unsplash.com/photo-1580901368919-7738efb0f228?auto=format&fit=crop&w=800&q=80',
        price: 3500
    },
    {
        id: 11,
        name: 'Rollers & Compactors',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Vibratory rollers and soil compactors for earthwork, road construction, and ground preparation.',
        specs: { weight: '3-15T', type: 'Single/Double Drum', vibration: 'Yes' },
        image: 'https://images.unsplash.com/photo-1581094794329-c8112c4e5190?auto=format&fit=crop&w=800&q=80',
        price: 1800
    },

    // ===== TRANSPORT SERVICES =====
    {
        id: 12,
        name: 'Flatbed Trailers',
        category: 'transport',
        brand: 'Various',
        description: 'Heavy-duty flatbed trailers for transporting oversized equipment, steel, and building materials.',
        specs: { capacity: '30-50T', length: '12-14m', type: 'Flatbed' },
        image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&w=800&q=80',
        price: 2200
    },
    {
        id: 13,
        name: 'Low-Bed Trailers',
        category: 'transport',
        brand: 'Various',
        description: 'Low-bed trailers for transporting tall and heavy machinery like cranes, excavators and bulldozers.',
        specs: { capacity: '50-80T', height: 'Low Profile', axles: '3-5' },
        image: 'https://images.unsplash.com/photo-1555530740-4c79f39a0acb?auto=format&fit=crop&w=800&q=80',
        price: 3500
    },
    {
        id: 14,
        name: 'Heavy-Duty Trailers',
        category: 'transport',
        brand: 'Various',
        description: 'Multi-axle heavy-duty trailers for exceptional loads and oversize cargo transport.',
        specs: { capacity: '60-120T', axles: '4-8', type: 'Multi-Axle' },
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
        price: 4500
    },
    {
        id: 15,
        name: 'Large-Capacity Tipper Trucks',
        category: 'transport',
        brand: 'Various',
        description: 'High-capacity tipper trucks for sand, aggregate, and bulk material transport. 20-40 ton options.',
        specs: { capacity: '20-40T', type: 'Tipper', drive: '6x4' },
        image: 'https://images.unsplash.com/photo-1583338917451-face2751d77?auto=format&fit=crop&w=800&q=80',
        price: 1800
    },
    {
        id: 16,
        name: 'Sweet Water Supply',
        category: 'transport',
        brand: 'LINX',
        description: 'Clean potable water supply service using tankers for construction sites and temporary facilities.',
        specs: { capacity: '10,000-30,000 L', type: 'Sweet Water', delivery: 'Tanker' },
        image: 'https://images.unsplash.com/photo-1581094794329-c8112c4e5190?auto=format&fit=crop&w=800&q=80',
        price: 600
    },
    {
        id: 17,
        name: 'Salt Water Supply',
        category: 'transport',
        brand: 'LINX',
        description: 'Salt water supply for dust suppression, compaction, and industrial applications on construction sites.',
        specs: { capacity: '10,000-30,000 L', type: 'Salt Water', delivery: 'Tanker' },
        image: 'https://images.unsplash.com/photo-1580901368919-7738efb0f228?auto=format&fit=crop&w=800&q=80',
        price: 450
    },
    {
        id: 18,
        name: 'Irrigation Water Supply',
        category: 'transport',
        brand: 'LINX',
        description: 'Bulk water delivery service for irrigation, landscaping, and agricultural applications.',
        specs: { capacity: '10,000-30,000 L', type: 'Irrigation', delivery: 'Tanker' },
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        price: 500
    },
    {
        id: 19,
        name: 'Drainage Water Removal',
        category: 'transport',
        brand: 'LINX',
        description: 'Complete drainage water removal and waste water transport services for dewatering sites.',
        specs: { capacity: '10,000-30,000 L', type: 'Drainage', pump: 'Included' },
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
        price: 700
    },

    // ===== VEHICLE RENTALS =====
    {
        id: 20,
        name: 'Passenger Cars',
        category: 'vehicle-rental',
        brand: 'Various',
        description: 'Comfortable passenger cars for business travel and daily commutes. Various models available.',
        specs: { seats: '4-5', fuel: 'Petrol/Diesel', transmission: 'Automatic' },
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
        price: 250
    },
    {
        id: 21,
        name: 'SUVs & 4x4',
        category: 'vehicle-rental',
        brand: 'Various',
        description: 'Rugged SUVs and 4x4 vehicles for site visits, off-road access, and desert terrain.',
        specs: { seats: '5-7', drive: '4WD', terrain: 'All-Terrain' },
        image: 'https://images.unsplash.com/photo-1555530740-4c79f39a0acb?auto=format&fit=crop&w=800&q=80',
        price: 400
    },
    {
        id: 22,
        name: 'Pickup Trucks',
        category: 'vehicle-rental',
        brand: 'Various',
        description: 'Reliable pickup trucks for site logistics, tool transport, and light cargo delivery.',
        specs: { capacity: '1T', seats: '2-5', Fuel: 'petrol/diesel' },
        image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&w=800&q=80',
        price: 350
    },

    // ===== STAFF TRANSPORTATION =====
    {
        id: 23,
        name: 'Vans',
        category: 'staff-transport',
        brand: 'Various',
        description: 'Comfortable AC minibuses for daily staff pickup and drop-off services. Seats 15-30 passengers.',
        specs: { seats: '12-15', ac: 'Yes', type: 'Minibus' },
        image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80',
        price: 600
    },
    {
        id: 24,
        name: 'Coasters',
        category: 'staff-transport',
        brand: 'Various',
        description: 'Toyota Coaster and similar vehicles for group transport with comfortable seating and AC.',
        specs: { seats: '22-30', ac: 'Yes', type: 'Coaster' },
        image: 'https://images.unsplash.com/photo-1555530740-4c79f39a0acb?auto=format&fit=crop&w=800&q=80',
        price: 550
    },
    {
        id: 25,
        name: 'Full-Size Buses',
        category: 'staff-transport',
        brand: 'Various',
        description: 'Large buses for workforce transportation with seating for 40-66 passengers. AC and comfortable.',
        specs: { seats: '40-66', ac: 'Yes', type: 'Bus' },
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
        price: 900
    }
];

// DOM elements
const filterButtonsContainer = document.getElementById('filterButtons');
const equipmentGrid = document.getElementById('equipmentGrid');
const equipmentCount = document.getElementById('equipmentCount');

let activeFilter = 'all';
let searchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const bodyCategory = document.body.dataset.category;

    // Check if we're on a category page (via body data attribute or URL)
    if (bodyCategory) {
        activeFilter = bodyCategory;
    } else {
        activeFilter = params.get('filter') || 'all';
    }

    searchQuery = params.get('search') || '';

    // If search query exists, filter by it
    if (searchQuery) {
        filterBySearch(searchQuery);
    } else {
        renderFilters();
        renderEquipment();
    }

    // Scroll to equipment section if coming from search
    if (params.get('filter') || params.get('search')) {
        setTimeout(() => {
            const equipmentSection = document.getElementById('equipment');
            if (equipmentSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const sectionPosition = equipmentSection.offsetTop - navHeight;
                window.scrollTo({
                    top: sectionPosition,
                    behavior: 'smooth'
                });
            }
        }, 300);
    }
});

// Filter by search query
function filterBySearch(query) {
    if (!query.trim()) {
        renderFilters();
        renderEquipment();
        return;
    }

    const searchTerm = query.toLowerCase().trim();

    // Determine which filters to use based on page type
    const bodyCategory = document.body.dataset.category;
    const filtersToSearch = bodyCategory ? categoryFilters : equipmentTypeFilters;

    // First try to match categories exactly
    const matchingCategories = filtersToSearch.filter(filter =>
        filter.label.toLowerCase().includes(searchTerm) ||
        filter.key.toLowerCase().includes(searchTerm)
    );

    if (matchingCategories.length > 0) {
        activeFilter = matchingCategories[0].key;
        renderFilters();
        renderEquipment();

        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = query;
        }

        if (equipmentCount) {
            equipmentCount.innerHTML = `Showing <strong>${matchingCategories[0].label}</strong> for search: "<strong>${query}</strong>"`;
        }
        return;
    }

    // If no category match, search in equipment items
    const matchingItems = equipmentItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.brand.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );

    if (matchingItems.length > 0) {
        activeFilter = 'all';
        renderFilters();
        renderFilteredItems(matchingItems);

        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = query;
        }

        if (equipmentCount) {
            equipmentCount.innerHTML = `Showing ${matchingItems.length} item${matchingItems.length === 1 ? '' : 's'} for search: "<strong>${query}</strong>"`;
        }
    } else {
        renderFilters();
        renderEquipment();
        if (equipmentCount) {
            equipmentCount.innerHTML = `No results found for "<strong>${query}</strong>". Showing all equipment.`;
        }
    }
}

// Render filter buttons
function renderFilters() {
    if (!filterButtonsContainer) return;
    filterButtonsContainer.innerHTML = '';

    const bodyCategory = document.body.dataset.category;
    const filtersToUse = bodyCategory ? categoryFilters : equipmentTypeFilters;

    filtersToUse.forEach(filter => {
        const button = document.createElement('button');
        button.className = `filter-btn ${filter.key === activeFilter ? 'active' : ''}`;
        button.dataset.filter = filter.key;
        button.textContent = filter.label;

        button.addEventListener('click', () => {
            activeFilter = filter.key;
            setActiveFilterButton();
            renderEquipment();
        });

        filterButtonsContainer.appendChild(button);
    });
}

function setActiveFilterButton() {
    if (!filterButtonsContainer) return;
    filterButtonsContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === activeFilter);
    });
}

// Render equipment
function renderEquipment() {
    if (!equipmentGrid) return;

    let items;
    if (activeFilter === 'all') {
        items = equipmentItems;
    } else {
        const bodyCategory = document.body.dataset.category;
        if (bodyCategory) {
            items = equipmentItems.filter(item => item.category === activeFilter);
        } else {
            items = equipmentItems.filter(item => {
                const itemEquipmentType = getEquipmentTypeFromItem(item);
                if (itemEquipmentType === null) return false;
                return itemEquipmentType === activeFilter;
            });
        }
    }

    equipmentGrid.innerHTML = '';

    if (items.length === 0) {
        equipmentGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--gray); margin-bottom: 20px;"></i>
                <h3>No Equipment Found</h3>
                <p>No equipment matches your search criteria. Try a different search term or category.</p>
            </div>
        `;
        updateEquipmentCount(0);
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.dataset.type = item.category;
        card.innerHTML = `
            <div class="vehicle-img">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="vehicle-content">
                <div class="vehicle-category">${getCategoryLabel(item.category)}</div>
                <h3 class="vehicle-name">${item.name}</h3>
                <p class="vehicle-brand"><strong>Brand:</strong> ${item.brand}</p>
                <p class="vehicle-description">${item.description}</p>
                <div class="vehicle-specs">
                    ${renderSpecs(item.specs)}
                </div>
                <div class="vehicle-actions">
                    <button class="btn-view" onclick="viewEquipmentDetails('${item.name}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                    <button class="btn-rent" onclick="openRentalModal(${item.id})">
                        <i class="fas fa-calendar-alt"></i> Rent Now
                    </button>
                </div>
            </div>
        `;
        equipmentGrid.appendChild(card);
    });

    updateEquipmentCount(items.length);
}

function renderFilteredItems(items) {
    if (!equipmentGrid) return;

    equipmentGrid.innerHTML = '';

    if (items.length === 0) {
        equipmentGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--gray); margin-bottom: 20px;"></i>
                <h3>No Equipment Found</h3>
                <p>No equipment matches your search criteria. Try a different search term.</p>
            </div>
        `;
        updateEquipmentCount(0);
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.dataset.type = item.category;
        card.innerHTML = `
            <div class="vehicle-img">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="vehicle-content">
                <div class="vehicle-category">${getCategoryLabel(item.category)}</div>
                <h3 class="vehicle-name">${item.name}</h3>
                <p class="vehicle-brand"><strong>Brand:</strong> ${item.brand}</p>
                <p class="vehicle-description">${item.description}</p>
                <div class="vehicle-specs">
                    ${renderSpecs(item.specs)}
                </div>
                <div class="vehicle-actions">
                    <button class="btn-view" onclick="viewEquipmentDetails('${item.name}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                    <button class="btn-rent" onclick="openRentalModal(${item.id})">
                        <i class="fas fa-calendar-alt"></i> Rent Now
                    </button>
                </div>
            </div>
        `;
        equipmentGrid.appendChild(card);
    });

    updateEquipmentCount(items.length);
}

function renderSpecs(specs) {
    const entries = Object.entries(specs || {});
    return entries.map(([label, value]) => `
        <div class="spec-item">
            <span class="spec-label">${formatLabel(label)}:</span>
            <span class="spec-value">${value}</span>
        </div>
    `).join('');
}

function formatLabel(label) {
    return label.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function updateEquipmentCount(total) {
    if (equipmentCount) {
        if (searchQuery) {
            equipmentCount.innerHTML = `Showing ${total} item${total === 1 ? '' : 's'} for search: "<strong>${searchQuery}</strong>"`;
        } else if (activeFilter !== 'all') {
            const bodyCategory = document.body.dataset.category;
            const filtersToUse = bodyCategory ? categoryFilters : equipmentTypeFilters;
            const category = filtersToUse.find(f => f.key === activeFilter)?.label || activeFilter;
            equipmentCount.innerHTML = `Showing ${total} ${category.toLowerCase()}${total === 1 ? '' : 's'}`;
        } else {
            equipmentCount.textContent = `Showing ${total} item${total === 1 ? '' : 's'}`;
        }
    }
}

function getCategoryLabel(key) {
    const equipmentTypeMatch = equipmentTypeFilters.find(f => f.key === key);
    if (equipmentTypeMatch) {
        return equipmentTypeMatch.label.toUpperCase();
    }
    const categoryMatch = categoryFilters.find(f => f.key === key);
    if (categoryMatch) {
        return categoryMatch.label.toUpperCase();
    }
    return key.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ').toUpperCase();
}

// Functions accessible from HTML onclick
function viewEquipmentDetails(name) {
    const item = equipmentItems.find(e => e.name === name);
    if (item) {
        const specs = Object.entries(item.specs || {}).map(([key, value]) =>
            `${formatLabel(key)}: ${value}`
        ).join('\n');

        alert(`${item.name}\n\nBrand: ${item.brand}\nCategory: ${getCategoryLabel(item.category)}\n\nDescription:\n${item.description}\n\nSpecifications:\n${specs}`);
    }
}

function openInquiryModal(equipmentName) {
    const modal = document.getElementById('inquiryModal');
    const equipmentInterest = document.getElementById('equipmentInterest');

    if (modal && equipmentInterest) {
        equipmentInterest.value = equipmentName;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    } else {
        alert(`Inquiry for: ${equipmentName}\n\nOur team will contact you shortly.`);
    }
}

// Dedicated close function for rental modal
function closeRentalModal() {
    const modal = document.getElementById('rentalModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    document.removeEventListener('keydown', handleRentalModalEsc);
}

function handleRentalModalEsc(e) {
    if (e.key === 'Escape') {
        closeRentalModal();
    }
}

// Open rental modal for quantity and date selection
function openRentalModal(itemId) {
    const item = equipmentItems.find(e => e.id === itemId);
    if (!item) return;

    // Create or get rental modal
    let modal = document.getElementById('rentalModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'rentalModal';
        modal.innerHTML = `
            <div class="modal-content rental-modal-content">
                <button class="modal-close" id="rentalModalClose">&times;</button>
                <h2><i class="fas fa-calendar-alt"></i> Rent Equipment</h2>
                <div id="rentalModalBody"></div>
            </div>
        `;
        document.body.appendChild(modal);

        // Close button
        document.getElementById('rentalModalClose').addEventListener('click', closeRentalModal);

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeRentalModal();
            }
        });
    }

    // Set modal content
    const modalBody = document.getElementById('rentalModalBody');
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    modalBody.innerHTML = `
        <div style="display: flex; flex-direction: column; height: 100%;">
            <div class="rental-item-info">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p><strong>Brand:</strong> ${item.brand}</p>
                    <p><strong>Category:</strong> ${getCategoryLabel(item.category)}</p>
                </div>
            </div>
            <div class="rental-form">
                <div class="form-group">
                    <label>Quantity</label>
                    <div class="quantity-input-group">
                        <button type="button" class="qty-btn" onclick="decreaseRentalQty()">-</button>
                        <input type="number" id="rentalQuantity" value="1" min="1" max="10" onchange="validateRentalQty()">
                        <button type="button" class="qty-btn" onclick="increaseRentalQty()">+</button>
                    </div>
                </div>
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="date" id="rentalStartDate" value="${today}" 
                        min="${today}" onchange="updateRentalEndDateMin()" required>
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="date" id="rentalEndDate" value="${tomorrow}" 
                        min="${tomorrow}" required>
                </div>
                <div class="rental-summary">
                    <p><strong>Rental Days:</strong> <span id="rentalDays">2</span> days</p>
                </div>
                <button class="btn-primary btn-large" onclick="addToCartFromModal(${itemId})" 
                    style="width: 100%; padding: 16px; font-size: 1.1rem; margin-top: auto;">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;

    // Update calculations when dates change
    const startDateEl = document.getElementById('rentalStartDate');
    const endDateEl = document.getElementById('rentalEndDate');
    const qtyEl = document.getElementById('rentalQuantity');
    if (startDateEl) startDateEl.addEventListener('change', calculateRentalTotal);
    if (endDateEl) endDateEl.addEventListener('change', calculateRentalTotal);
    if (qtyEl) qtyEl.addEventListener('change', calculateRentalTotal);

    // Store item ID in modal for calculation
    modal.dataset.itemId = itemId;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    // Add ESC key listener
    document.addEventListener('keydown', handleRentalModalEsc);
    calculateRentalTotal();
}

// Rental modal helper functions
function increaseRentalQty() {
    const qtyInput = document.getElementById('rentalQuantity');
    if (qtyInput && parseInt(qtyInput.value) < 10) {
        qtyInput.value = parseInt(qtyInput.value) + 1;
        calculateRentalTotal();
    }
}

function decreaseRentalQty() {
    const qtyInput = document.getElementById('rentalQuantity');
    if (qtyInput && parseInt(qtyInput.value) > 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
        calculateRentalTotal();
    }
}

function validateRentalQty() {
    const qtyInput = document.getElementById('rentalQuantity');
    if (qtyInput) {
        let value = parseInt(qtyInput.value) || 1;
        if (value < 1) value = 1;
        if (value > 10) value = 10;
        qtyInput.value = value;
        calculateRentalTotal();
    }
}

function updateRentalEndDateMin() {
    const startDate = document.getElementById('rentalStartDate');
    const endDate = document.getElementById('rentalEndDate');
    if (startDate && endDate) {
        const start = new Date(startDate.value);
        const minEnd = new Date(start.getTime() + 86400000).toISOString().split('T')[0];
        endDate.min = minEnd;
        if (endDate.value < minEnd) {
            endDate.value = minEnd;
        }
        calculateRentalTotal();
    }
}

function calculateRentalTotal() {
    const startDate = document.getElementById('rentalStartDate');
    const endDate = document.getElementById('rentalEndDate');
    const rentalDaysEl = document.getElementById('rentalDays');

    if (!startDate || !endDate || !rentalDaysEl) return;

    const start = new Date(startDate.value);
    const end = new Date(endDate.value);

    if (end < start) {
        rentalDaysEl.textContent = '0';
        return;
    }

    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    rentalDaysEl.textContent = diffDays;
}

// Fixed: Add to cart from modal
function addToCartFromModal(itemId) {
    const item = equipmentItems.find(e => e.id === itemId);
    if (!item) return;

    const quantity = parseInt(document.getElementById('rentalQuantity').value) || 1;

    const startDate = document.getElementById('rentalStartDate').value;
    const endDate = document.getElementById('rentalEndDate').value;

    if (!startDate || !endDate) {
        alert('Please select both start and end dates');
        return;
    }

    if (new Date(endDate) < new Date(startDate)) {
        alert('End date must be after start date');
        return;
    }

    const rentalDetails = {
        quantity,
        startDate,
        endDate
    };

    // Create the cart item object
    const cartItem = {
        ...item,
        rentalDetails
    };

    if (typeof addToCart === 'function') {
        addToCart(cartItem);

        // Close modal properly
        closeRentalModal();
    } else {
        console.error('addToCart function not found');
        alert('Cart system not loaded. Please refresh the page.');
    }
}