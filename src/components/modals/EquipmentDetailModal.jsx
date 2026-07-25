import { useModal } from '../../context/ModalContext';
import { getCategoryLabel, renderSpecs } from '../../data/equipment';

export default function EquipmentDetailModal() {
    const { equipDetailOpen, equipDetailItem, closeEquipDetail, openRental } = useModal();

    if (!equipDetailOpen || !equipDetailItem) return null;

    const handleRent = () => {
        closeEquipDetail();
        setTimeout(() => {
            openRental(equipDetailItem.id);
        }, 300);
    };

    return (
        <div className="modal" style={{ display: 'flex' }} onClick={(e) => { if (e.target === e.currentTarget) closeEquipDetail(); }}>
            <div className="modal-content equip-detail-modal">
                <button className="modal-close" onClick={closeEquipDetail}>&times;</button>
                <h2><i className="fas fa-info-circle"></i> Equipment Details</h2>
                
                <div className="equip-detail-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="equip-detail-image" style={{ width: '100%', textAlign: 'center' }}>
                        <img src={equipDetailItem.image} alt={equipDetailItem.name} style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }} />
                    </div>
                    <div className="equip-detail-info" style={{ width: '100%' }}>
                        <div className="vehicle-category" style={{ marginBottom: '10px', display: 'inline-block' }}>
                            {getCategoryLabel(equipDetailItem.category)}
                        </div>
                        <h3>{equipDetailItem.name}</h3>
                        <p style={{ fontSize: '1.1rem', marginBottom: '15px' }}><strong>Brand:</strong> {equipDetailItem.brand}</p>
                        
                        <div className="equip-description-box" style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
                            <p style={{ margin: 0, lineHeight: '1.6' }}>{equipDetailItem.description}</p>
                        </div>

                        <h4 style={{ marginBottom: '15px', color: 'var(--primary)' }}><i className="fas fa-cogs"></i> Technical Specifications</h4>
                        <div className="vehicle-specs" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {renderSpecs(equipDetailItem.specs).map((spec, j) => (
                                <div className="spec-item" key={j} style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '10px', borderRadius: '6px' }}>
                                    <span className="spec-label" style={{ fontWeight: '600', color: 'var(--gray)' }}>{spec.label}:</span>
                                    <span className="spec-value" style={{ marginLeft: '5px' }}>{spec.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="equip-detail-actions" style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                            <button className="btn-primary" onClick={handleRent} style={{ flex: 1, padding: '15px', fontSize: '1.1rem' }}>
                                <i className="fas fa-calendar-alt"></i> Rent Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
