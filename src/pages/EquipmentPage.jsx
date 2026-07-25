import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { equipmentTypeFilters, getCategoryLabel, renderSpecs } from '../data/equipment';
import { generateSuggestions } from '../data/searchData';
import { useModal } from '../context/ModalContext';

export default function EquipmentPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { openRental, openEquipDetail } = useModal();
    const [equipmentItems, setEquipmentItems] = useState([]);
    const [activeFilter, setActiveFilter] = useState(searchParams.get('filter') || 'all');
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

    useEffect(() => {
        const fetchEquipment = async () => {
            try {
                const res = await fetch('/api/equipment');
                const data = await res.json();
                if (data.success && data.equipment) {
                    const parsedEquipment = data.equipment.map(item => ({
                        ...item,
                        specs: typeof item.specs === 'string' ? JSON.parse(item.specs) : item.specs || {}
                    }));
                    setEquipmentItems(parsedEquipment);
                }
            } catch (err) {
                console.error('Failed to fetch equipment', err);
            }
        };
        fetchEquipment();
    }, []);

    useEffect(() => {
        const f = searchParams.get('filter');
        const s = searchParams.get('search');
        if (f) setActiveFilter(f);
        if (s) { setSearchQuery(s); setSearchInput(s); }
        // Scroll to equipment
        if (f || s) {
            setTimeout(() => {
                const el = document.getElementById('equipment');
                if (el) {
                    const navH = document.querySelector('.navbar')?.offsetHeight || 70;
                    window.scrollTo({ top: el.offsetTop - navH, behavior: 'smooth' });
                }
            }, 300);
        }
    }, [searchParams]);

    const getFilteredItems = () => {
        if (searchQuery) {
            const term = searchQuery.toLowerCase();
            const matchingFilter = equipmentTypeFilters.find(f => f.label.toLowerCase().includes(term) || f.key.toLowerCase().includes(term));
            if (matchingFilter) {
                if (matchingFilter.key === 'all') return equipmentItems;
                return equipmentItems.filter(item => item.category === matchingFilter.key);
            }
            return equipmentItems.filter(item =>
                item.name.toLowerCase().includes(term) || item.brand.toLowerCase().includes(term) ||
                item.category.toLowerCase().includes(term) || item.description.toLowerCase().includes(term)
            );
        }
        if (activeFilter === 'all') return equipmentItems;
        return equipmentItems.filter(item => item.category === activeFilter);
    };

    const items = getFilteredItems();

    const handleSearchInput = (e) => {
        const q = e.target.value;
        setSearchInput(q);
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

    const doSearch = (q) => {
        const query = q || searchInput;
        if (query.trim()) {
            setSearchQuery(query);
            setActiveFilter('all');
            setShowSuggestions(false);
        }
    };

    const viewDetails = (name) => {
        const item = equipmentItems.find(e => e.name === name);
        if (item) {
            openEquipDetail(item);
        }
    };

    const getCountText = () => {
        if (searchQuery) return <span>Showing {items.length} item{items.length === 1 ? '' : 's'} for search: "<strong>{searchQuery}</strong>"</span>;
        if (activeFilter !== 'all') {
            const cat = equipmentTypeFilters.find(f => f.key === activeFilter)?.label || activeFilter;
            return <span>Showing {items.length} {cat.toLowerCase()}{items.length === 1 ? '' : 's'}</span>;
        }
        return <span>Showing {items.length} item{items.length === 1 ? '' : 's'}</span>;
    };

    return (
        <>
            <section className="equipment-hero-section">
                <div className="hero-overlay"></div>
            </section>

            <section className="hero-heading-section">
                <div className="container">
                    <h1 className="hero-heading-title">Equipment <span className="highlight">Catalog</span></h1>
                    <p className="hero-heading-subtitle">Browse our comprehensive range of heavy equipment, transport vehicles, and rental services.</p>
                    <div className="search-section">
                        <div className="search-box-modern">
                            <i className="fas fa-search search-icon-left"></i>
                            <input type="text" placeholder="Search for equipment, vehicles, or services..."
                                value={searchInput} onChange={handleSearchInput}
                                onKeyDown={(e) => e.key === 'Enter' && doSearch()}
                                onFocus={() => searchInput.trim() && setShowSuggestions(true)} />
                            <button className="search-btn-modern" onClick={() => doSearch()}>
                                <i className="fas fa-search"></i> Search
                            </button>
                        </div>
                        {showSuggestions && (
                            <div className="search-suggestions-modern active">
                                {suggestions.length > 0 ? suggestions.map((s, i) => (
                                    <div key={i} className="search-suggestion-item-modern" onClick={() => { setSearchInput(s.text); doSearch(s.text); }}>
                                        <i className={s.icon}></i>
                                        <span className="suggestion-text-modern">{s.text}</span>
                                        <span className="suggestion-category-modern">{s.category}</span>
                                    </div>
                                )) : (
                                    <div className="search-suggestion-item no-results">
                                        <i className="fas fa-search"></i>
                                        <span className="suggestion-text">No results found for "{searchInput}"</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="section bg-light" id="equipment">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Equipment <span className="highlight">Catalog</span></h2>
                        <p className="section-subtitle">Browse equipment by type with quick filters</p>
                        <div className="filter-buttons" id="filterButtons">
                            {equipmentTypeFilters.map(f => (
                                <button key={f.key} className={`filter-btn${f.key === activeFilter ? ' active' : ''}`}
                                    onClick={() => { setActiveFilter(f.key); setSearchQuery(''); }}>
                                    {f.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div id="equipmentCount" style={{ textAlign: 'center', marginBottom: '16px', color: 'var(--gray)' }}>{getCountText()}</div>
                    <div className="vehicles-grid" id="equipmentGrid">
                        {items.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px' }}>
                                <i className="fas fa-search" style={{ fontSize: '3rem', color: 'var(--gray)', marginBottom: '20px' }}></i>
                                <h3>No Equipment Found</h3>
                                <p>No equipment matches your search criteria. Try a different search term or category.</p>
                            </div>
                        ) : items.map(item => (
                            <div className="vehicle-card" key={item.id} data-type={item.category}>
                                <div className="vehicle-img"><img src={item.image} alt={item.name} loading="lazy" /></div>
                                <div className="vehicle-content">
                                    <div className="vehicle-category">{getCategoryLabel(item.category)}</div>
                                    <h3 className="vehicle-name">{item.name}</h3>
                                    <p className="vehicle-brand"><strong>Brand:</strong> {item.brand}</p>
                                    <p className="vehicle-description">{item.description}</p>
                                    <div className="vehicle-specs">
                                        {renderSpecs(item.specs).map((spec, j) => (
                                            <div className="spec-item" key={j}>
                                                <span className="spec-label">{spec.label}:</span>
                                                <span className="spec-value">{spec.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="vehicle-actions">
                                        <button className="btn-view" onClick={() => viewDetails(item.name)}>
                                            <i className="fas fa-info-circle"></i> Details
                                        </button>
                                        <button className="btn-rent" onClick={() => openRental(item.id)}>
                                            <i className="fas fa-calendar-alt"></i> Rent Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
