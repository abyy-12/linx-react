// Search suggestions data
export const searchData = {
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

// Category catalog data
export const categoryCatalog = {
    heavyEquipment: {
        name: 'Heavy Equipment',
        icon: 'fa-helmet-safety',
        keywords: ['heavy equipment', 'crane', 'forklift', 'manlift', 'loader', 'grader', 'roller', 'bobcat'],
        filter: 'heavy-equipment',
        page: '/equipment?filter=heavy-equipment'
    },
    transport: {
        name: 'Transport Services',
        icon: 'fa-truck-moving',
        keywords: ['transport', 'trailer', 'tipper', 'water supply', 'flatbed', 'low-bed', 'drainage'],
        filter: 'transport',
        page: '/equipment?filter=transport'
    },
    vehicleRental: {
        name: 'Vehicle Rentals',
        icon: 'fa-car-alt',
        keywords: ['vehicle', 'car', 'suv', 'pickup', 'rental'],
        filter: 'vehicle-rental',
        page: '/equipment?filter=vehicle-rental'
    },
    staffTransport: {
        name: 'Staff Transportation',
        icon: 'fa-users',
        keywords: ['staff', 'bus', 'minibus', 'coaster', 'passenger'],
        filter: 'staff-transport',
        page: '/equipment?filter=staff-transport'
    }
};

// Equipment type mapping for search routing
export const equipmentTypeMapping = {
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

export function generateSuggestions() {
    const suggestions = [];

    searchData.equipment.forEach(item => {
        suggestions.push({ text: item, category: 'Heavy Equipment', icon: 'fas fa-tools', type: 'equipment' });
    });
    searchData.transport.forEach(item => {
        suggestions.push({ text: item, category: 'Transport', icon: 'fas fa-truck-moving', type: 'transport' });
    });
    searchData.vehicles.forEach(item => {
        suggestions.push({ text: item, category: 'Vehicles', icon: 'fas fa-car', type: 'vehicles' });
    });
    searchData.services.forEach(item => {
        suggestions.push({ text: item, category: 'Services', icon: 'fas fa-concierge-bell', type: 'services' });
    });

    return suggestions;
}

export function getSearchRoute(query) {
    const normalized = query.toLowerCase();

    // Check equipment type mapping
    for (const [filter, keywords] of Object.entries(equipmentTypeMapping)) {
        if (keywords.some(keyword => normalized.includes(keyword))) {
            return `/equipment?filter=${filter}`;
        }
    }

    // Check category catalog
    const matchedCategory = Object.entries(categoryCatalog).find(([, item]) =>
        item.name.toLowerCase().includes(normalized) ||
        item.keywords.some(k => normalized.includes(k))
    );
    if (matchedCategory) {
        return `/equipment?filter=${matchedCategory[1].filter}`;
    }

    // Check search data
    if (searchData.equipment.some(item => item.toLowerCase().includes(normalized))) {
        return '/equipment';
    }
    if (searchData.vehicles && searchData.vehicles.some(item => item.toLowerCase().includes(normalized))) {
        return '/equipment?filter=vehicle-rental';
    }
    if (searchData.services.some(item => item.toLowerCase().includes(normalized))) {
        return '/services';
    }

    return '/equipment';
}
