import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categoryCatalog, generateSuggestions, getSearchRoute } from '../data/searchData';
import useScrollAnimation from '../hooks/useScrollAnimation';

export default function HomePage() {
    const [showLoader, setShowLoader] = useState(false);
    const [showWebsite, setShowWebsite] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [searchVisible, setSearchVisible] = useState(false);
    const navigate = useNavigate();
    const intervalRef = useRef(null);
    const slides = ['/images/slide1.jpeg', '/images/slide2.jpeg', '/images/slide3.jpeg'];

    useScrollAnimation();

    // Loader animation
    useEffect(() => {
        const played = sessionStorage.getItem('introPlayed');
        if (!played) {
            setShowLoader(true);
            setShowWebsite(false);
            sessionStorage.setItem('introPlayed', 'true');
            sessionStorage.setItem('logoAnimationPlayed', 'true');
            setTimeout(() => { setShowLoader(false); setShowWebsite(true); }, 2000);
        }
    }, []);

    // Hero slideshow
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 3000);
        return () => clearInterval(intervalRef.current);
    }, []);

    const goToSlide = (index) => {
        clearInterval(intervalRef.current);
        setCurrentSlide(index);
        intervalRef.current = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 3000);
    };

    // Search entrance animation
    useEffect(() => {
        setTimeout(() => setSearchVisible(true), 300);
    }, []);

    // Search
    const handleSearchInput = (e) => {
        const q = e.target.value;
        setSearchQuery(q);
        if (q.trim().length > 0) {
            const all = generateSuggestions();
            const ql = q.toLowerCase();
            const filtered = all.filter(s => s.text.toLowerCase().includes(ql) || s.category.toLowerCase().includes(ql));
            setSuggestions(filtered.slice(0, 8));
            setShowSuggestions(true);
        } else {
            setShowSuggestions(false);
        }
    };

    const performSearch = (q) => {
        const query = q || searchQuery;
        if (query.trim()) {
            navigate(getSearchRoute(query));
            setShowSuggestions(false);
        }
    };

    return (
        <>
            {showLoader && (
                <div id="loader">
                    <img src="/logo.jpeg" className="intro-logo" alt="LINX" />
                </div>
            )}

            {showWebsite && (
                <div id="website" style={{ display: 'block' }}>
                    {/* Hero Slideshow */}
                    <section className="hero-slideshow" id="home">
                        {slides.map((slide, i) => (
                            <div className={`hero-slide${i === currentSlide ? ' active' : ''}`} key={i}>
                                <img src={slide} alt={`Slide ${i + 1}`} loading="eager" />
                            </div>
                        ))}
                        <div className="hero-slideshow-overlay"></div>
                        <div className="hero-text-overlay">
                            <h1 className="hero-tagline">
                                <span>Connecting</span>
                                <span>Projects...</span>
                                <span>Powering</span>
                                <span>Progress...</span>
                            </h1>
                            <ul className="hero-services-list">
                                <li>Heavy Equipment Rentals</li>
                                <li>Transport Services</li>
                                <li>Vehicle Rentals</li>
                                <li>Staff Transportation</li>
                            </ul>
                            <p className="hero-company-name">LINX General Transport and Contracting L.L.C</p>
                        </div>
                        <div className="hero-slideshow-dots">
                            {slides.map((_, i) => (
                                <span key={i} className={`dot${i === currentSlide ? ' active' : ''}`} onClick={() => goToSlide(i)}></span>
                            ))}
                        </div>
                    </section>

                    {/* Search Bar */}
                    <div className={`search-section animate-entrance${searchVisible ? ' visible' : ''}`}>
                        <div className="search-box-modern">
                            <i className="fas fa-search search-icon-left"></i>
                            <input type="text" placeholder="Search for equipment, vehicles, or services..."
                                value={searchQuery} onChange={handleSearchInput}
                                onKeyDown={(e) => e.key === 'Enter' && performSearch()}
                                onFocus={() => searchQuery.trim() && setShowSuggestions(true)} />
                            <button className="search-btn-modern" onClick={() => performSearch()}>
                                <i className="fas fa-search"></i> Search
                            </button>
                        </div>
                        {showSuggestions && (
                            <div className="search-suggestions-modern active" id="searchSuggestions">
                                {suggestions.length > 0 ? suggestions.map((s, i) => (
                                    <div key={i} className="search-suggestion-item-modern" onClick={() => { setSearchQuery(s.text); performSearch(s.text); }}>
                                        <i className={s.icon}></i>
                                        <span className="suggestion-text-modern">{s.text}</span>
                                        <span className="suggestion-category-modern">{s.category}</span>
                                    </div>
                                )) : (
                                    <div className="search-suggestion-item no-results">
                                        <i className="fas fa-search"></i>
                                        <span className="suggestion-text">No results found for "{searchQuery}"</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Categories */}
                    <section className="section" id="categories">
                        <div className="container">
                            <div className="section-header">
                                <h2 className="section-title"> <span className="highlight">Categories</span></h2>
                                <p className="section-descriptions">Discover dependable rental equipment built to power every step of your project.</p>
                            </div>
                            <div className="catalog-grid" id="categoryGrid">
                                {Object.entries(categoryCatalog).map(([key, item]) => (
                                    <div key={key} className="catalog-card" onClick={() => navigate(item.page)}>
                                        <div className="catalog-icon"><i className={`fa-solid ${item.icon}`}></i></div>
                                        <h3>{item.name}</h3>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Our Fleet */}
                    <section className="section fleet-section" id="fleet">
                        <div className="fleet-wave-top" aria-hidden="true">
                            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                                <path d="M0,96L60,85.3C120,75,240,53,360,53.3C480,53,600,75,720,80C840,85,960,75,1080,69.3C1200,64,1320,64,1380,64L1440,64L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" fill="#06265B"></path>
                            </svg>
                        </div>
                        <div className="container">
                            <div className="section-header fleet-header">
                                <h2 className="section-title">Our Fleet</h2>
                                <p className="section-description">Explore our wide range of reliable rental and transportation services designed to ensure efficiency, safety, and seamless operations for your business needs.</p>
                            </div>
                            <div className="fleet-list">
                                {[
                                    { title: 'Heavy Equipment Rentals', img: '/hero-vehicles.png', alt: 'Heavy equipment rentals', desc: 'Reliable heavy machinery solutions for construction and industrial project needs.', filter: 'heavy-equipment' },
                                    { title: 'Transport Services', img: '/hero-fleet.png', alt: 'Transport services', desc: 'Safe and efficient transportation of materials and equipment with timely delivery.', filter: 'transport' },
                                    { title: 'Vehicle Rentals', img: '/images/pickup.jpeg', alt: 'Commercial rental vehicles for logistics and projects', desc: 'Flexible and dependable vehicle rental services for business and logistics operations.', filter: 'vehicle-rental' },
                                    { title: 'Staff Transportation', img: '/images/staff.jpeg', alt: 'Comfortable staff transportation buses and vans', desc: 'Comfortable and punctual transportation services for workforce and project teams.', filter: 'staff-transport' }
                                ].map((fleet, i) => (
                                    <article className="fleet-item" key={i}>
                                        <div className="fleet-item-inner">
                                            <div className="fleet-item-media"><img src={fleet.img} alt={fleet.alt} /></div>
                                            <div className="fleet-item-body">
                                                <h3 className="fleet-item-title">{fleet.title}</h3>
                                                <p>{fleet.desc}</p>
                                                <div className="fleet-item-actions">
                                                    <Link to={`/equipment?filter=${fleet.filter}`} className="btn-inquiry"><i className="fas fa-info-circle"></i> View Details</Link>
                                                    <Link to="/contact" className="btn-inquiry"><i className="fas fa-envelope"></i> Enquiry</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Contracting & Specialized Services */}
                    <section className="contracting-section">
                        <div className="contracting-overlay">
                            <div className="contracting-content">
                                <h2><br /> 𝐂𝐨𝐧𝐭𝐫𝐚𝐜𝐭𝐢𝐧𝐠 𝐀𝐧𝐝 𝐒𝐩𝐞𝐜𝐢𝐚𝐥𝐢𝐳𝐞𝐝 𝐒𝐞𝐫𝐯𝐢𝐜𝐞𝐬</h2>
                                <ul className="contracting-list">
                                    <li>All Kind Building Projects Contracting</li>
                                    <li>Mechanical &amp; Electrical Contracting</li>
                                    <li>Buildings Maintenance &amp; Cleaning Services</li>
                                    <li>Facilities Management</li>
                                    <li>Elevators &amp; Escalators Installation and Repair</li>
                                    <li>Electronic Parking Management Systems Installation &amp; Maintenance</li>
                                    <li>Heavy Machines and Equipment Renting</li>
                                    <li>Transport of Materials (Light &amp; Heavy Trucks)</li>
                                    <li>Passenger Transportation via Rented Buses</li>
                                    <li>Waste Water Transportation</li>
                                    <li>Onshore &amp; Offshore Oil and Gas Field Support Services</li>
                                </ul>
                            </div>
                            <div className="contracting-image-side">
                                <img src="/images/contracting image.jpeg" alt="Industrial contracting services" />
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
