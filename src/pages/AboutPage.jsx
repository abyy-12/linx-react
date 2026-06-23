export default function AboutPage() {
    return (
        <>
            <section className="section page-no-hero" id="overview">
                <div className="container">
                    <div className="about-overview">
                        <div className="about-text-content">
                            <h2 className="section-title1">About Us</h2>
                            <div className="story-content">
                                <p>Since our inception in 2018, LINX General Transport and Contracting L.L.C has been driven by a clear goal: to become a trusted backbone for project operations across the UAE.</p>
                                <p>As industry demands evolved, we strengthened our capabilities by modernizing our fleet, improving service standards, and expanding our operational scope. Our rebranding to LINX marked the beginning of a new chapter—defined by professionalism, reliability, and continuous growth.</p>
                                <p>Today, we proudly support leading construction and industrial companies across the Emirates. With a strong focus on safety, efficiency, and customer satisfaction, we deliver dependable equipment, skilled manpower, and transportation solutions that keep projects moving forward—every day.</p>
                            </div>
                        </div>
                        <div className="about-hero-image">
                            <img src="/images/abouts.jpeg" alt="LINX industrial operations and construction equipment fleet" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section bg-light" id="mission-vision">
                <div className="container">
                    <div className="mission-vision-container">
                        <div className="vision-card">
                            <div className="mv-icon"><i className="fas fa-eye"></i></div>
                            <h3>Our Vision</h3>
                            <p>To be recognized as one of the UAE's most trusted heavy equipment and transportation companies by delivering dependable services, upholding safety excellence, and maintaining strong operational performance in support of the nation's infrastructure growth.</p>
                        </div>
                        <div className="mission-card">
                            <div className="mv-icon"><i className="fas fa-bullseye"></i></div>
                            <h3>Our Mission</h3>
                            <p>To deliver safe, reliable, and efficient heavy equipment rental and transportation solutions that enable our clients to complete their projects on time and with confi­dence. We are committed to operational excellence through strict safety standards, modern equipment, and custom­er-focused services. By continuously upgrading our fleet, empowering our workforce, and optimizing our process­es, we aim to build long-term partnerships and exceed client expectations.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="team">
                <div className="container">
                    <div className="about-overview">
                        <div className="about-text-content">
                            <div className="section-header" style={{ textAlign: 'left' }}>
                                <h2 className="section-title" style={{ textAlign: 'left' }}>Our <span className="highlight">Team</span></h2>
                                <p className="section-subtitle" style={{ textAlign: 'left' }}>Experienced Professionals at Your Service</p>
                            </div>
                            <p>Our leadership team brings decades of industry experience, ensuring strategic direction and operational excellence. We are backed by certified mechanics, technicians, and operators who maintain our fleet to the highest standards.</p>
                            <p style={{ marginTop: '12px' }}>Our dedicated customer support team is available 24/7 to assist with equipment selection, scheduling, and on-site support—ensuring every project runs smoothly from start to finish.</p>
                        </div>
                        <div className="about-industrial-image">
                            <img src="/about-industrial.png" alt="LINX industrial operations and heavy equipment at work" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
