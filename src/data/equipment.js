// Equipment type filters for equipment page
export const equipmentTypeFilters = [
    { key: 'all', label: 'All Equipment' },
    { key: 'heavy-equipment', label: 'Heavy Equipment' },
    { key: 'transport', label: 'Transport Services' },
    { key: 'vehicle-rental', label: 'Vehicle Rentals' },
    { key: 'staff-transport', label: 'Staff Transportation' }
];

export const equipmentItems = [
    // ===== HEAVY EQUIPMENT RENTALS =====
    {
        id: 1,
        name: 'Mobile Cranes',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Heavy-duty mobile cranes for lifting operations on construction sites, available in multiple capacities from 25T to 200T.',
        specs: { capacity: '25-200T', boom: 'Up to 60m', drive: '6x6' },
        image: '/mobilecrane.png',
        price: 5000
    },
    {
        id: 2,
        name: 'Forklifts',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Industrial forklifts for material handling, warehouse operations, and construction site logistics.',
        specs: { capacity: '2.5-10T', power: '60-120 HP', lift: '3-6m' },
        image: '/images/forklift.png',
        price: 800
    },
    {
        id: 3,
        name: 'Manlifts (Scissor & Boom Lifts)',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Scissor lifts and boom lifts for elevated work access, maintenance, and construction at height.',
        specs: { height: '12-40m', capacity: '200-450 kg', type: 'Scissor/Boom' },
        image: '/images/manlift.png',
        price: 1200
    },
    {
        id: 4,
        name: 'Spider Lifts',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Compact tracked spider lifts for accessing confined spaces and indoor/outdoor elevated work.',
        specs: { height: '15-52m', weight: '2-5T', tracks: 'Rubber' },
        image: '/images/spiderlift.png',
        price: 0
    },
    {
        id: 5,
        name: 'Boom Trucks (Hiab)',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Truck-mounted cranes (Hiab) for loading, unloading, and lifting heavy materials on-site.',
        specs: { capacity: '5-25T', boom: '8-18m', type: 'Truck-Mounted' },
        image: '/images/boomtrucks.png',
        price: 2500
    },
    {
        id: 6,
        name: 'Bobcats',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Versatile compact loaders for site cleanup, grading, trenching, and material handling in tight spaces.',
        specs: { weight: '3-5T', power: '60-100 HP', lift: '1.2T' },
        image: '/images/bobcats.png',
        price: 900
    },
    {
        id: 7,
        name: 'Skid Steer Loaders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Highly maneuverable skid steer loaders with attachment compatibility for diverse applications.',
        specs: { weight: '3-5T', power: '60-100 HP', lift: '1.5T' },
        image: '/images/skidsteer.jpeg',
        price: 950
    },
    {
        id: 8,
        name: 'Wheel Loaders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Front-end wheel loaders for bulk material handling, stockpiling, and loading trucks.',
        specs: { weight: '15-25T', power: '180-300 HP', bucket: '2-4 m\u00b3' },
        image: '/images/wheelloader.png',
        price: 3000
    },
    {
        id: 9,
        name: 'Backhoe Loaders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'All-purpose backhoe loaders for excavation, trenching, loading, and utility work.',
        specs: { weight: '7-10T', power: '90-110 HP', bucket: '1.0 m\u00b3' },
        image: '/images/backhoe.jpeg',
        price: 1200
    },
    {
        id: 10,
        name: 'Graders',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Motor graders for road construction, grading, and leveling. Precise blade control for fine finishing.',
        specs: { weight: '15-20T', power: '180-250 HP', blade: '3.7m' },
        image: '/images/grader.jpeg',
        price: 3500
    },
    {
        id: 11,
        name: 'Rollers & Compactors',
        category: 'heavy-equipment',
        brand: 'Various',
        description: 'Vibratory rollers and soil compactors for earthwork, road construction, and ground preparation.',
        specs: { weight: '3-15T', type: 'Single/Double Drum', vibration: 'Yes' },
        image: '/images/roller.jpeg',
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
        image: '/images/flatbed.png',
        price: 2200
    },
    {
        id: 13,
        name: 'Low-Bed Trailers',
        category: 'transport',
        brand: 'Various',
        description: 'Low-bed trailers for transporting tall and heavy machinery like cranes, excavators and bulldozers.',
        specs: { capacity: '50-80T', height: 'Low Profile', axles: '3-5' },
        image: '/images/lowbed.jpeg',
        price: 3500
    },
    {
        id: 14,
        name: 'Heavy-Duty Trailers',
        category: 'transport',
        brand: 'Various',
        description: 'Multi-axle heavy-duty trailers for exceptional loads and oversize cargo transport.',
        specs: { capacity: '60-120T', axles: '4-8', type: 'Multi-Axle' },
        image: '/images/heavy.jpeg',
        price: 4500
    },
    {
        id: 15,
        name: 'Large-Capacity Tipper Trucks',
        category: 'transport',
        brand: 'Various',
        description: 'High-capacity tipper trucks for sand, aggregate, and bulk material transport. 20-40 ton options.',
        specs: { capacity: '20-40T', type: 'Tipper', drive: '6x4' },
        image: '/images/large.jpeg',
        price: 1800
    },
    {
        id: 16,
        name: 'Sweet Water Supply',
        category: 'transport',
        brand: 'LINX',
        description: 'Clean potable water supply service using tankers for construction sites and temporary facilities.',
        specs: { capacity: '10,000-30,000 L', type: 'Sweet Water', delivery: 'Tanker' },
        image: '/images/sweetwater.jpeg',
        price: 600
    },
    {
        id: 17,
        name: 'Salt Water Supply',
        category: 'transport',
        brand: 'LINX',
        description: 'Salt water supply for dust suppression, compaction, and industrial applications on construction sites.',
        specs: { capacity: '10,000-30,000 L', type: 'Salt Water', delivery: 'Tanker' },
        image: '/images/saltwater.jpeg',
        price: 450
    },
    {
        id: 18,
        name: 'Irrigation Water Supply',
        category: 'transport',
        brand: 'LINX',
        description: 'Bulk water delivery service for irrigation, landscaping, and agricultural applications.',
        specs: { capacity: '10,000-30,000 L', type: 'Irrigation', delivery: 'Tanker' },
        image: '/images/irrigation.jpeg',
        price: 500
    },
    {
        id: 19,
        name: 'Drainage Water Removal',
        category: 'transport',
        brand: 'LINX',
        description: 'Complete drainage water removal and waste water transport services for dewatering sites.',
        specs: { capacity: '10,000-30,000 L', type: 'Drainage', pump: 'Included' },
        image: '/images/drainage.jpeg',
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
        image: '/images/passenger.jpeg',
        price: 250
    },
    {
        id: 21,
        name: 'SUVs & 4x4',
        category: 'vehicle-rental',
        brand: 'Various',
        description: 'Rugged SUVs and 4x4 vehicles for site visits, off-road access, and desert terrain.',
        specs: { seats: '5-7', drive: '4WD', terrain: 'All-Terrain' },
        image: '/images/suv.png',
        price: 400
    },
    {
        id: 22,
        name: 'Pickup Trucks',
        category: 'vehicle-rental',
        brand: 'Various',
        description: 'Reliable pickup trucks for site logistics, tool transport, and light cargo delivery.',
        specs: { capacity: '1T', seats: '2-5', type: 'Pickup' },
        image: '/images/pickup.jpeg',
        price: 350
    },

    // ===== STAFF TRANSPORTATION =====
    {
        id: 23,
        name: 'Vans',
        category: 'staff-transport',
        brand: 'Various',
        description: 'Comfortable AC minibuses for daily staff pickup and drop-off services. Seats 13-15 passengers.',
        specs: { seats: '13-15', ac: 'Yes', type: 'Minibus' },
        image: '/images/vans.jpeg',
        price: 600
    },
    {
        id: 24,
        name: 'Coasters',
        category: 'staff-transport',
        brand: 'Various',
        description: 'Toyota Coaster and similar vehicles for group transport with comfortable seating and AC.',
        specs: { seats: '22-30', ac: 'Yes', type: 'Coaster' },
        image: '/images/coaster.jpeg',
        price: 550
    },
    {
        id: 25,
        name: 'Full-Size Buses',
        category: 'staff-transport',
        brand: 'Various',
        description: 'Large buses for workforce transportation with seating for 40-66 passengers. AC and comfortable.',
        specs: { seats: '40-66', ac: 'Yes', type: 'Bus' },
        image: '/images/full.jpeg',
        price: 900
    }
];

export function getCategoryLabel(key) {
    const match = equipmentTypeFilters.find(f => f.key === key);
    if (match) return match.label.toUpperCase();
    return key.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ').toUpperCase();
}

export function formatLabel(label) {
    return label.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export function renderSpecs(specs) {
    return Object.entries(specs || {}).map(([label, value]) => ({
        label: formatLabel(label),
        value
    }));
}
