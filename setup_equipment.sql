-- Equipment Table Setup for LINX Admin Dashboard
-- Run this against the linx_admin database

CREATE TABLE IF NOT EXISTS equipment (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    brand VARCHAR(100) DEFAULT 'Various',
    description TEXT,
    specs JSONB DEFAULT '{}',
    image VARCHAR(500),
    price NUMERIC(10,2) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed existing equipment data
INSERT INTO equipment (name, category, brand, description, specs, image, price, sort_order) VALUES
('Mobile Cranes', 'heavy-equipment', 'Various', 'Heavy-duty mobile cranes for lifting operations on construction sites, available in multiple capacities from 25T to 200T.', '{"capacity":"25-200T","boom":"Up to 60m","drive":"6x6"}', 'mobilecrane.png', 5000, 1),
('Forklifts', 'heavy-equipment', 'Various', 'Industrial forklifts for material handling, warehouse operations, and construction site logistics.', '{"capacity":"2.5-10T","power":"60-120 HP","lift":"3-6m"}', 'images/forklift.png', 800, 2),
('Manlifts (Scissor & Boom Lifts)', 'heavy-equipment', 'Various', 'Scissor lifts and boom lifts for elevated work access, maintenance, and construction at height.', '{"height":"12-40m","capacity":"200-450 kg","type":"Scissor/Boom"}', 'images/manlift.png', 1200, 3),
('Spider Lifts', 'heavy-equipment', 'Various', 'Compact tracked spider lifts for accessing confined spaces and indoor/outdoor elevated work.', '{"height":"15-52m","weight":"2-5T","tracks":"Rubber"}', 'images/spiderlift.png', 0, 4),
('Boom Trucks (Hiab)', 'heavy-equipment', 'Various', 'Truck-mounted cranes (Hiab) for loading, unloading, and lifting heavy materials on-site.', '{"capacity":"5-25T","boom":"8-18m","type":"Truck-Mounted"}', 'images/boomtrucks.png', 2500, 5),
('Bobcats', 'heavy-equipment', 'Various', 'Versatile compact loaders for site cleanup, grading, trenching, and material handling in tight spaces.', '{"weight":"3-5T","power":"60-100 HP","lift":"1.2T"}', 'images/bobcats.png', 900, 6),
('Skid Steer Loaders', 'heavy-equipment', 'Various', 'Highly maneuverable skid steer loaders with attachment compatibility for diverse applications.', '{"weight":"3-5T","power":"60-100 HP","lift":"1.5T"}', 'images/skidsteer.jpeg', 950, 7),
('Wheel Loaders', 'heavy-equipment', 'Various', 'Front-end wheel loaders for bulk material handling, stockpiling, and loading trucks.', '{"weight":"15-25T","power":"180-300 HP","bucket":"2-4 m³"}', 'images/wheelloader.png', 3000, 8),
('Backhoe Loaders', 'heavy-equipment', 'Various', 'All-purpose backhoe loaders for excavation, trenching, loading, and utility work.', '{"weight":"7-10T","power":"90-110 HP","bucket":"1.0 m³"}', 'images/backhoe.jpeg', 1200, 9),
('Graders', 'heavy-equipment', 'Various', 'Motor graders for road construction, grading, and leveling. Precise blade control for fine finishing.', '{"weight":"15-20T","power":"180-250 HP","blade":"3.7m"}', 'images/grader.jpeg', 3500, 10),
('Rollers & Compactors', 'heavy-equipment', 'Various', 'Vibratory rollers and soil compactors for earthwork, road construction, and ground preparation.', '{"weight":"3-15T","type":"Single/Double Drum","vibration":"Yes"}', 'images/roller.jpeg', 1800, 11),
('Flatbed Trailers', 'transport', 'Various', 'Heavy-duty flatbed trailers for transporting oversized equipment, steel, and building materials.', '{"capacity":"30-50T","length":"12-14m","type":"Flatbed"}', 'images/flatbed.png', 2200, 12),
('Low-Bed Trailers', 'transport', 'Various', 'Low-bed trailers for transporting tall and heavy machinery like cranes, excavators and bulldozers.', '{"capacity":"50-80T","height":"Low Profile","axles":"3-5"}', 'images/lowbed.jpeg', 3500, 13),
('Heavy-Duty Trailers', 'transport', 'Various', 'Multi-axle heavy-duty trailers for exceptional loads and oversize cargo transport.', '{"capacity":"60-120T","axles":"4-8","type":"Multi-Axle"}', 'images/heavy.jpeg', 4500, 14),
('Large-Capacity Tipper Trucks', 'transport', 'Various', 'High-capacity tipper trucks for sand, aggregate, and bulk material transport. 20-40 ton options.', '{"capacity":"20-40T","type":"Tipper","drive":"6x4"}', 'images/large.jpeg', 1800, 15),
('Sweet Water Supply', 'transport', 'LINX', 'Clean potable water supply service using tankers for construction sites and temporary facilities.', '{"capacity":"10,000-30,000 L","type":"Sweet Water","delivery":"Tanker"}', 'images/sweetwater.jpeg', 600, 16),
('Salt Water Supply', 'transport', 'LINX', 'Salt water supply for dust suppression, compaction, and industrial applications on construction sites.', '{"capacity":"10,000-30,000 L","type":"Salt Water","delivery":"Tanker"}', 'images/saltwater.jpeg', 450, 17),
('Irrigation Water Supply', 'transport', 'LINX', 'Bulk water delivery service for irrigation, landscaping, and agricultural applications.', '{"capacity":"10,000-30,000 L","type":"Irrigation","delivery":"Tanker"}', 'images/irrigation.jpeg', 500, 18),
('Drainage Water Removal', 'transport', 'LINX', 'Complete drainage water removal and waste water transport services for dewatering sites.', '{"capacity":"10,000-30,000 L","type":"Drainage","pump":"Included"}', 'images/drainage.jpeg', 700, 19),
('Passenger Cars', 'vehicle-rental', 'Various', 'Comfortable passenger cars for business travel and daily commutes. Various models available.', '{"seats":"4-5","fuel":"Petrol/Diesel","transmission":"Automatic"}', 'images/passenger.jpeg', 250, 20),
('SUVs & 4x4', 'vehicle-rental', 'Various', 'Rugged SUVs and 4x4 vehicles for site visits, off-road access, and desert terrain.', '{"seats":"5-7","drive":"4WD","terrain":"All-Terrain"}', 'images/suv.png', 400, 21),
('Pickup Trucks', 'vehicle-rental', 'Various', 'Reliable pickup trucks for site logistics, tool transport, and light cargo delivery.', '{"capacity":"1T","seats":"2-5","type":"Pickup"}', 'images/pickup.jpeg', 350, 22),
('Vans', 'staff-transport', 'Various', 'Comfortable AC minibuses for daily staff pickup and drop-off services. Seats 15-30 passengers.', '{"seats":"13-15","ac":"Yes","type":"Minibus"}', 'images/vans.jpeg', 600, 23),
('Coasters', 'staff-transport', 'Various', 'Toyota Coaster and similar vehicles for group transport with comfortable seating and AC.', '{"seats":"22-30","ac":"Yes","type":"Coaster"}', 'images/coaster.jpeg', 550, 24),
('Full-Size Buses', 'staff-transport', 'Various', 'Large buses for workforce transportation with seating for 40-66 passengers. AC and comfortable.', '{"seats":"40-66","ac":"Yes","type":"Bus"}', 'images/full.jpeg', 900, 25)
ON CONFLICT DO NOTHING;
