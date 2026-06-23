import { Link } from 'react-router-dom';

export default function ServicesPage() {
    return (
        <>
            <section className="section page-no-hero" id="services">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our <span className="highlight">Services</span></h2>
                        <p className="section-subtitle">Comprehensive Construction & Transportation Solutions</p>
                        <p className="section-description">We offer a wide range of services to support your projects from start to finish.</p>
                    </div>

                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon"><i className="fas fa-cogs"></i></div>
                            <div className="service-content">
                                <h3>Heavy Equipment Rentals</h3>
                                <p>From cranes to forklifts and manlifts, we offer a range of high-performance equipment to suit your project needs.</p>
                                <ul className="service-features">
                                    <li><i className="fas fa-check"></i> Mobile Cranes & Lifting Equipment</li>
                                    <li><i className="fas fa-check"></i> Forklifts & Manlifts</li>
                                    <li><i className="fas fa-check"></i> Earth Moving Machinery</li>
                                    <li><i className="fas fa-check"></i> Operator Services Available</li>
                                </ul>
                                <Link to="/equipment" className="btn-primary" style={{ marginTop: '20px' }}>
                                    <i className="fas fa-eye"></i> View Equipment Catalog
                                </Link>
                            </div>
                        </div>

                        <div className="service-card">
                            <div className="service-icon"><i className="fas fa-truck-moving"></i></div>
                            <div className="service-content">
                                <h3>Transport Services</h3>
                                <p>We provide reliable transportation solutions using our fleet of trucks and tankers, perfect for moving equipment and goods efficiently.</p>
                                <ul className="service-features">
                                    <li><i className="fas fa-check"></i> Flatbed & Low-Bed Trailers</li>
                                    <li><i className="fas fa-check"></i> Heavy-Duty Trailers</li>
                                    <li><i className="fas fa-check"></i> Tipper Trucks</li>
                                    <li><i className="fas fa-check"></i> GPS Tracked Fleet</li>
                                </ul>
                                <Link to="/equipment?filter=transport" className="btn-primary" style={{ marginTop: '20px', textDecoration: 'none' }}>
                                    <i className="fas fa-truck"></i> View Transport Equipment
                                </Link>
                            </div>
                        </div>

                        <div className="service-card">
                            <div className="service-icon"><i className="fas fa-car-alt"></i></div>
                            <div className="service-content">
                                <h3>Vehicle Rentals</h3>
                                <p>Flexible rental options for cars, buses, and other light vehicles with monthly and weekly terms.</p>
                                <ul className="service-features">
                                    <li><i className="fas fa-check"></i> Passenger Cars & SUVs</li>
                                    <li><i className="fas fa-check"></i> Minibuses & Coasters</li>
                                    <li><i className="fas fa-check"></i> Monthly/Weekly Rentals</li>
                                    <li><i className="fas fa-check"></i> Full Insurance Coverage</li>
                                </ul>
                                <Link to="/equipment?filter=vehicle-rental" className="btn-primary" style={{ marginTop: '20px', textDecoration: 'none' }}>
                                    <i className="fas fa-car"></i> View Rental Vehicles
                                </Link>
                            </div>
                        </div>

                        <div className="service-card">
                            <div className="service-icon"><i className="fas fa-users"></i></div>
                            <div className="service-content">
                                <h3>Staff Transportation</h3>
                                <p>Safe and comfortable transportation solutions to ensure smooth movement of your team to and from job sites.</p>
                                <ul className="service-features">
                                    <li><i className="fas fa-check"></i> Daily Staff Pickup/Drop</li>
                                    <li><i className="fas fa-check"></i> Shift-Based Transport</li>
                                    <li><i className="fas fa-check"></i> AC Comfort Vehicles</li>
                                    <li><i className="fas fa-check"></i> Experienced Drivers</li>
                                </ul>
                                <Link to="/equipment?filter=staff-transport" className="btn-primary" style={{ marginTop: '20px', textDecoration: 'none' }}>
                                    <i className="fas fa-user-friends"></i> View Staff Transport
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section bg-light" id="process">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Our <span className="highlight">Process</span></h2>
                        <p className="section-subtitle">Simple & Efficient Service Delivery</p>
                    </div>
                    <div className="process-steps">
                        {[
                            { num: 1, title: 'Enquiry', desc: 'Discuss your project requirements and assess the equipment or services needed.' },
                            { num: 2, title: 'Quotation', desc: 'Receive a detailed quote with transparent pricing and service specifications.' },
                            { num: 3, title: 'Approval', desc: 'Review and approve the quotation. We prepare all necessary documentation.' },
                            { num: 4, title: 'Delivery', desc: 'Equipment delivery or service execution as per agreed schedule and terms.' },
                            { num: 5, title: 'Support', desc: 'Ongoing support during rental period or service execution with 24/7 assistance.' },
                            { num: 6, title: 'Completion', desc: 'Service completion, equipment pickup, and final settlement of accounts.' }
                        ].map(step => (
                            <div className="process-step" key={step.num}>
                                <div className="step-number">{step.num}</div>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
