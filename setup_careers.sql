-- Career Openings Table for LINX Admin Dashboard

CREATE TABLE IF NOT EXISTS career_openings (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    job_type VARCHAR(50) DEFAULT 'Full-time',
    description TEXT,
    requirements JSONB DEFAULT '[]',
    location VARCHAR(100) DEFAULT 'Abu Dhabi, UAE',
    department VARCHAR(100) DEFAULT '',
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed existing career openings
INSERT INTO career_openings (title, job_type, description, requirements, location, sort_order) VALUES
('Heavy Equipment Operator', 'Full-time', 'Operate cranes, forklifts, and heavy machinery on construction sites with strict adherence to safety protocols.', '["Valid UAE Driving License (Heavy)","Minimum 3 years experience in heavy equipment operation","Knowledge of safety procedures and protocols","Physical fitness and ability to work in outdoor conditions","Basic communication skills in English"]', 'Abu Dhabi, UAE', 1),
('Diesel Mechanic', 'Full-time', 'Maintain and repair diesel-powered equipment and vehicles, perform diagnostics and ensure fleet readiness.', '["Diploma in Mechanical/Diesel Engineering","Minimum 5 years experience in diesel engine repair","Hands-on knowledge of hydraulic and electrical systems","Ability to read technical diagrams and manuals","Valid UAE driving license preferred"]', 'Abu Dhabi, UAE', 2),
('Transport Coordinator', 'Full-time', 'Manage fleet scheduling, driver assignments, and transport logistics to ensure timely and efficient deliveries.', '["Bachelor''s degree in Logistics or related field","Minimum 2 years experience in fleet management","Strong organizational and communication skills","Proficiency in MS Office and logistics software","Problem-solving skills and attention to detail"]', 'Abu Dhabi, UAE', 3),
('Site Safety Officer', 'Full-time', 'Enforce safety policies at job sites, conduct safety audits, and train staff on hazard prevention.', '["NEBOSH or IOSH certification","Minimum 3 years experience in construction safety","Knowledge of UAE safety regulations","Excellent report writing and documentation skills","Ability to conduct safety trainings and audits"]', 'Abu Dhabi, UAE', 4)
ON CONFLICT DO NOTHING;
