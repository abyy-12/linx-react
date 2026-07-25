import { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';

export default function CareersPage() {
    const { showToast } = useModal();
    const [jobOpenings, setJobOpenings] = useState([]);
    const [applyPanelOpen, setApplyPanelOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', position: '', experience: '', cover: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchOpenings = async () => {
            try {
                const res = await fetch('/api/career-openings');
                const data = await res.json();
                if (data.success && data.openings) {
                    // Parse requirements if it's a string, format job_type to type to match existing structure
                    const formattedJobs = data.openings.map(job => ({
                        ...job,
                        type: job.job_type,
                        requirements: typeof job.requirements === 'string' ? JSON.parse(job.requirements) : job.requirements || []
                    }));
                    setJobOpenings(formattedJobs);
                }
            } catch (err) {
                console.error('Failed to fetch job openings', err);
            }
        };
        fetchOpenings();
    }, []);

    const openApplyPanel = (job) => {
        setSelectedJob(job);
        setFormData(prev => ({ ...prev, position: job.title }));
        setApplyPanelOpen(true);
        setSubmitted(false);
    };

    const closeApplyPanel = () => {
        setApplyPanelOpen(false);
        setSelectedJob(null);
        setFormData({ fullName: '', email: '', phone: '', position: '', experience: '', cover: '' });
        setSubmitted(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch('/api/career', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    position: formData.position,
                    experience: formData.experience,
                    cover_letter: formData.cover
                })
            });
            const data = await res.json();
            if (data.success) {
                setSubmitted(true);
            } else {
                showToast(data.message || 'Something went wrong', 'error');
            }
        } catch {
            showToast('An error occurred. Please try again.', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    return (
        <>
            <section className="career-page-heading">
                <div className="container"><h1>𝐂𝐚𝐫𝐞𝐞𝐫𝐬</h1></div>
            </section>

            <section className="section bg-light" id="openings">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Current <span className="highlight">Openings</span></h2>
                        <p className="section-description">Explore our latest career opportunities and join our growing team.</p>
                    </div>
                    <div className="openings-compact-grid" id="openingsGrid">
                        {jobOpenings.map(job => (
                            <div className="job-card-compact" key={job.id}>
                                <span className="job-badge">{job.type}</span>
                                <h3>{job.title}</h3>
                                <p>{job.description}</p>
                                <button className="btn-primary apply-btn" onClick={() => openApplyPanel(job)}>
                                    <i className="fas fa-paper-plane"></i> Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Apply Panel Overlay */}
            {applyPanelOpen && selectedJob && (
                <div className="apply-panel-overlay" id="applyPanelOverlay" style={{ display: 'flex' }}>
                    <div className="apply-panel">
                        {submitted ? (
                            <div className="apply-panel-success">
                                <button className="apply-panel-close" onClick={closeApplyPanel}>&times;</button>
                                <div className="modal-success-state">
                                    <div className="success-icon-wrap">
                                        <i className="fas fa-check-circle"></i>
                                    </div>
                                    <h2>Application Submitted!</h2>
                                    <p>Thank you for applying for <strong>{selectedJob.title}</strong>. Our HR team will review your application and contact you soon.</p>
                                    <button className="btn-primary" onClick={closeApplyPanel} style={{ marginTop: '20px', padding: '14px 40px', fontSize: '1.05rem' }}>
                                        <i className="fas fa-thumbs-up"></i> Got it!
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="apply-panel-requirements">
                                    <h3>{selectedJob.title}</h3>
                                    <span className="job-badge-light">{selectedJob.type}</span>
                                    <h4>Requirements</h4>
                                    <ul>
                                        {selectedJob.requirements.map((req, i) => (
                                            <li key={i}>{req}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="apply-panel-form">
                                    <button className="apply-panel-close" onClick={closeApplyPanel}>&times;</button>
                                    <h3>Submit Your Details</h3>
                                    <form onSubmit={handleSubmit}>
                                        <div className="form-group">
                                            <input type="text" name="fullName" placeholder="Full Name" required value={formData.fullName} onChange={handleChange} />
                                        </div>
                                        <div className="form-group">
                                            <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleChange} />
                                        </div>
                                        <div className="form-group">
                                            <input type="tel" name="phone" placeholder="Phone Number" required value={formData.phone} onChange={handleChange} />
                                        </div>
                                        <div className="form-group">
                                            <input type="text" name="position" placeholder="Position Applied For" readOnly value={formData.position} />
                                        </div>
                                        <div className="form-group">
                                            <input type="text" name="experience" placeholder="Years of Experience" required value={formData.experience} onChange={handleChange} />
                                        </div>
                                        <div className="form-group">
                                            <textarea name="cover" placeholder="Brief cover message (optional)" rows="3" value={formData.cover} onChange={handleChange}></textarea>
                                        </div>
                                        <button type="submit" className="btn-submit" disabled={submitting}>
                                            {submitting ? <><i className="fas fa-spinner fa-spin"></i> Submitting...</> : <><i className="fas fa-paper-plane"></i> Submit Application</>}
                                        </button>
                                    </form>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* HR Contact */}
            <section className="hr-contact-section" style={{ padding: '50px 0', background: '#ffffff' }}>
                <div className="container">
                    <div className="hr-contact-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(135deg, #ffffff 0%, #ffffff 100%)', borderRadius: '16px', padding: '40px 50px', boxShadow: '0 15px 40px rgba(6, 38, 91, 0.25)', gap: '40px' }}>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '1.6rem', fontWeight: 700, color: '#000000', marginBottom: '6px' }}>HR Contact</h3>
                            <p style={{ color: 'rgba(0, 0, 0, 0.6)', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px' }}>HR Department</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                <a href="mailto:hr@linxtransport.com" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(0, 0, 0, 0.9)', textDecoration: 'none', fontSize: '1rem' }}>
                                    <i className="fas fa-envelope" style={{ fontSize: '1.1rem', color: '#A01516', width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
                                    hr@linxtransport.com
                                </a>
                                <a href="tel:+971508325721" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(0, 0, 0, 0.9)', textDecoration: 'none', fontSize: '1rem' }}>
                                    <i className="fas fa-phone" style={{ fontSize: '1.1rem', color: '#A01516', width: '36px', height: '36px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
                                    +971 50 832 5721
                                </a>
                            </div>
                            <p style={{ color: 'rgba(0, 0, 0, 0.5)', fontSize: '0.88rem', marginTop: '20px', lineHeight: 1.6 }}>Reach out to us for any career inquiries. We're happy to help!</p>
                        </div>
                        <div className="hr-logo-side">
                            <img src="/logo.jpeg" alt="LINX Logo" style={{ maxHeight: '80px', width: 'auto', objectFit: 'contain' }} />
                            <p className="logo-tagline">Connecting Projects...<br />Powering Progress...</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Work at LINX */}
            <section className="section" id="why-work">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Work at <span className="highlight">LINX</span></h2>
                        <p className="section-description">Join a team that values growth, safety, and innovation.</p>
                    </div>
                    <div className="benefits-grid">
                        {[
                            { icon: 'fa-chart-line', title: 'Career Growth', desc: 'Continuous learning and development opportunities to advance your career.' },
                            { icon: 'fa-hand-holding-usd', title: 'Competitive Pay', desc: 'Attractive salary packages with comprehensive benefits.' },
                            { icon: 'fa-shield-alt', title: 'Safe Environment', desc: 'Strong safety culture with proper training and equipment.' },
                            { icon: 'fa-users', title: 'Team Culture', desc: 'A supportive and collaborative work environment where every voice matters.' }
                        ].map((b, i) => (
                            <div className="benefit-card" key={i}>
                                <div className="benefit-icon"><i className={`fas ${b.icon}`}></i></div>
                                <h3>{b.title}</h3>
                                <p>{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
