import { useState, useCallback, FormEvent } from 'react';
import LogoSvg from './components/LogoSvg';
import WhatsAppIcon from './components/WhatsAppIcon';
import AnimateOnScroll from './components/AnimateOnScroll';
import { useScrolled, useScrollTopVisible, useActiveSection, useScrollTo } from './hooks/useScrollEffects';

const WHATSAPP_LINK = 'https://wa.me/218918615094';
const SECTION_IDS = ['home', 'about', 'mvv', 'services', 'why-us', 'contact'];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const scrolled = useScrolled();
  const scrollTopVisible = useScrollTopVisible();
  const activeSection = useActiveSection(SECTION_IDS);
  const scrollTo = useScrollTo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleNavClick = useCallback(
    (id: string) => {
      scrollTo(id);
      setMobileMenuOpen(false);
      document.body.style.overflow = '';
    },
    [scrollTo]
  );

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  }, []);

  const handleFormSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get('fullName') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    const waMessage = encodeURIComponent(
      `Hello Noor Alshifa Alarabi,\n\nMy Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.open(`${WHATSAPP_LINK}?text=${waMessage}`, '_blank');

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      form.reset();
    }, 3000);
  }, []);

  return (
    <>
      {/* ========== HEADER ========== */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="header-inner">
          <div className="header-logo" onClick={() => handleNavClick('home')}>
            <LogoSvg variant="header" />
            <div className="header-logo-text">
              <span className="brand-name">Noor Alshifa Alarabi</span>
              <span className="brand-tagline">Healthcare Solutions</span>
            </div>
          </div>

          <nav className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="header-whatsapp" aria-label="Contact on WhatsApp">
              <WhatsAppIcon />
              <span>Contact on WhatsApp</span>
            </a>
            <button
              className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* ========== HERO ========== */}
      <section className="hero" id="home">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
        <div className="hero-dna-line"></div>
        <div className="hero-dna-line"></div>
        <div className="hero-dna-line"></div>
        <div className="hero-dna-line"></div>

        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">
                <span className="pulse-dot"></span>
                Trusted Healthcare Partner
              </div>
              <h1 className="hero-title">
                Trusted Healthcare &<br />
                <span className="highlight">Medical Solutions</span>
              </h1>
              <p className="hero-subtitle">
                Noor Alshifa Alarabi is committed to delivering reliable medical, pharmaceutical, and healthcare-related solutions with professionalism, quality, and care.
              </p>
              <p className="hero-intro">
                We work with dedication to support healthcare needs through dependable services, quality-focused solutions, and a strong commitment to excellence. Our goal is to build trust and provide value through every partnership.
              </p>
              <div className="hero-buttons">
                <a onClick={() => handleNavClick('services')} className="btn btn-white" style={{ cursor: 'pointer' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/><path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/><path d="M3.5 14H5v1.5C5 16.33 4.33 17 3.5 17S2 16.33 2 15.5 2.67 14 3.5 14z"/><path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/><path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/><path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/><path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/></svg>
                  Our Services
                </a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-number">100%</div>
                  <div className="hero-stat-label">Commitment</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">24/7</div>
                  <div className="hero-stat-label">Support</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">Trust</div>
                  <div className="hero-stat-label">Built</div>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-logo-container">
                <div className="hero-logo-ring"></div>
                <div className="hero-logo-ring"></div>
                <div className="hero-logo-ring"></div>
                <LogoSvg variant="hero" className="hero-logo-main" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section className="about section-padding" id="about">
        <div className="container">
          <div className="about-grid">
            <AnimateOnScroll animation="fade-left">
              <div className="about-image-wrapper">
                <LogoSvg variant="about" className="about-logo-display" />
                <div className="about-floating-card">
                  <div className="about-floating-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                  </div>
                  <div>
                    <div className="about-floating-text">Healthcare Excellence</div>
                    <div className="about-floating-sub">Quality Standards</div>
                  </div>
                </div>
                <div className="about-floating-card">
                  <div className="about-floating-icon green">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
                  </div>
                  <div>
                    <div className="about-floating-text">Trusted Partner</div>
                    <div className="about-floating-sub">Reliable Service</div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-right">
              <div className="about-content">
                <div className="section-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                  About Us
                </div>
                <h2>About <span style={{ color: 'var(--primary)' }}>Noor Alshifa Alarabi</span></h2>
                <p>Noor Alshifa Alarabi is a company focused on providing trusted healthcare, pharmaceutical, and medical-related solutions. We aim to support clients and partners with professionalism, integrity, and a commitment to quality.</p>
                <p>Our approach is built on reliability, customer care, and long-term relationships. We believe that strong service, clear communication, and dependable standards are essential in the healthcare sector.</p>
                <p>Whether serving businesses, healthcare providers, or customers, Noor Alshifa Alarabi is dedicated to delivering excellence and building confidence through every interaction.</p>
                <div className="about-features">
                  {['Professional Service', 'Quality Focused', 'Reliable Partner', 'Client Commitment'].map((feat) => (
                    <div key={feat} className="about-feature">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ========== MISSION / VISION / VALUES ========== */}
      <section className="mvv section-padding" id="mvv">
        <div className="container">
          <AnimateOnScroll>
            <div className="section-header">
              <div className="section-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                Our Foundation
              </div>
              <h2 className="section-title">Mission, Vision & <span>Values</span></h2>
              <p className="section-subtitle">The principles that guide our commitment to excellence in healthcare solutions.</p>
            </div>
          </AnimateOnScroll>

          <div className="mvv-grid">
            <AnimateOnScroll delay={1}>
              <div className="mvv-card">
                <div className="mvv-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
                </div>
                <h3>Our Mission</h3>
                <p>To provide dependable healthcare and medical-related solutions that meet high standards of quality, trust, and service.</p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={2}>
              <div className="mvv-card">
                <div className="mvv-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <h3>Our Vision</h3>
                <p>To become a recognized and respected name in the healthcare and pharmaceutical field through professionalism, innovation, and customer satisfaction.</p>
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll>
            <div className="section-header" style={{ marginBottom: '36px' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--gray-900)' }}>Our Core Values</h3>
            </div>
          </AnimateOnScroll>

          <div className="values-grid">
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, title: 'Quality', desc: 'We focus on high standards in everything we do.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>, title: 'Trust', desc: 'We build confidence through honesty and reliability.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, title: 'Care', desc: 'We value people, service, and long-term relationships.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>, title: 'Professionalism', desc: 'We work with responsibility, consistency, and excellence.' },
            ].map((val, i) => (
              <AnimateOnScroll key={val.title} delay={i + 1}>
                <div className="value-card">
                  <div className="value-icon">{val.icon}</div>
                  <h4>{val.title}</h4>
                  <p>{val.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section className="services section-padding" id="services">
        <div className="container">
          <AnimateOnScroll>
            <div className="section-header">
              <div className="section-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                What We Offer
              </div>
              <h2 className="section-title">Our <span>Services</span></h2>
              <p className="section-subtitle">We offer healthcare and medical-related solutions designed to support quality service, professional standards, and customer needs.</p>
            </div>
          </AnimateOnScroll>

          <div className="services-grid">
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5l-1 1 2 2-2 2 1 1"/></svg>, title: 'Medical Supplies', desc: 'Providing dependable access to medical-related products and supply solutions with a focus on quality and consistency.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"/><rect x="9" y="7" width="6" height="4" rx="1"/><line x1="12" y1="14" x2="12" y2="14.01"/></svg>, title: 'Pharmaceutical Support', desc: 'Supporting healthcare and pharmaceutical needs through trusted sourcing and professional service.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>, title: 'Healthcare Solutions', desc: 'Offering practical and reliable healthcare-oriented services tailored to client requirements.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>, title: 'Distribution & Delivery', desc: 'Ensuring efficient coordination and timely delivery to support smooth operations and dependable access.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>, title: 'Client Support', desc: 'Maintaining strong communication and responsive customer service to build trusted relationships.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>, title: 'Quality Commitment', desc: 'Working with attention to standards, reliability, and continuous improvement in all areas of service.' },
            ].map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i + 1}>
                <div className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="service-link">
                    Learn More
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </a>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="why-us section-padding" id="why-us">
        <div className="container">
          <AnimateOnScroll>
            <div className="section-header">
              <div className="section-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                Our Strengths
              </div>
              <h2 className="section-title">Why Choose <span>Noor Alshifa Alarabi</span></h2>
              <p className="section-subtitle">Discover the qualities that make us a trusted partner in healthcare and medical solutions.</p>
            </div>
          </AnimateOnScroll>

          <div className="why-us-grid">
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, title: 'Trusted Service', desc: 'We prioritize reliability and professionalism in every step of our work.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>, title: 'Quality Focus', desc: 'We are committed to maintaining high standards in healthcare-related solutions.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>, title: 'Customer Commitment', desc: 'We value every client relationship and aim to provide responsive, dependable support.' },
            ].map((card, i) => (
              <AnimateOnScroll key={card.title} delay={i + 1}>
                <div className="why-us-card">
                  <div className="why-us-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <div className="why-us-grid-bottom">
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>, title: 'Professional Approach', desc: 'Our work reflects integrity, clear communication, and respect for client needs.' },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, title: 'Long-Term Partnerships', desc: 'We believe in building lasting relationships based on trust, consistency, and mutual success.' },
            ].map((card, i) => (
              <AnimateOnScroll key={card.title} delay={i + 4}>
                <div className="why-us-card">
                  <div className="why-us-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="cta section-padding">
        <div className="container">
          <AnimateOnScroll>
            <div className="cta-container">
              <div className="cta-content">
                <h2>Looking for a Trusted Healthcare Partner?</h2>
                <p>Connect with Noor Alshifa Alarabi today to learn more about our services and how we can support your healthcare and medical-related needs.</p>
                <div className="cta-buttons">
                  <a onClick={() => handleNavClick('contact')} className="btn btn-white" style={{ cursor: 'pointer' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    Contact Us
                  </a>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                    <WhatsAppIcon />
                    WhatsApp Now
                  </a>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section className="contact section-padding" id="contact">
        <div className="container">
          <AnimateOnScroll>
            <div className="section-header">
              <div className="section-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                Get In Touch
              </div>
              <h2 className="section-title">Contact <span>Us</span></h2>
              <p className="section-subtitle">We are here to answer your questions and help you find the right solution for your needs. Reach out to us directly.</p>
            </div>
          </AnimateOnScroll>

          <div className="contact-grid">
            <AnimateOnScroll animation="fade-left">
              <div className="contact-info">
                <h3>Let's Start a Conversation</h3>
                <p>Reach out to us through WhatsApp or send us a message through the contact form. We look forward to hearing from you.</p>

                <div className="contact-details">
                  <div className="contact-detail">
                    <div className="contact-detail-icon blue">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <div className="contact-detail-content">
                      <h4>Company</h4>
                      <p>Noor Alshifa Alarabi</p>
                    </div>
                  </div>
                  <div className="contact-detail">
                    <div className="contact-detail-icon green">
                      <WhatsAppIcon />
                    </div>
                    <div className="contact-detail-content">
                      <h4>WhatsApp</h4>
                      <p><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">+218 91 861 5094</a></p>
                    </div>
                  </div>
                  <div className="contact-detail">
                    <div className="contact-detail-icon blue">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </div>
                    <div className="contact-detail-content">
                      <h4>Working Hours</h4>
                      <p>We are available to support your needs</p>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '28px' }}>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                    <WhatsAppIcon style={{ width: 20, height: 20 }} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-right">
              <div className="contact-form-wrapper">
                <h3>Send Us a Message</h3>
                <p>Fill out the form below and we'll get back to you promptly.</p>
                <form onSubmit={handleFormSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name</label>
                      <input type="text" id="fullName" name="fullName" placeholder="Your full name" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input type="tel" id="phone" name="phone" placeholder="Your phone number" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" name="email" placeholder="your@email.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" placeholder="How can we help you?" rows={5} required></textarea>
                  </div>
                  <div className="form-buttons">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={formSubmitted ? { background: '#059669', borderColor: '#059669' } : {}}
                    >
                      {formSubmitted ? (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}><polyline points="20 6 9 17 4 12"/></svg>
                          Sent Successfully!
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                          Send Message
                        </>
                      )}
                    </button>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                      <WhatsAppIcon style={{ width: 18, height: 18 }} />
                      WhatsApp
                    </a>
                  </div>
                </form>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <LogoSvg variant="footer" />
                <span className="footer-brand-name">Noor Alshifa Alarabi</span>
              </div>
              <p className="footer-desc">Trusted healthcare and medical-related solutions with quality, care, and professionalism.</p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <div className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <a key={item.id} onClick={() => handleNavClick(item.id)}>{item.label}</a>
                ))}
              </div>
            </div>

            <div>
              <h4>Services</h4>
              <div className="footer-links">
                {['Medical Supplies', 'Pharmaceutical Support', 'Healthcare Solutions', 'Distribution & Delivery', 'Client Support'].map((s) => (
                  <a key={s} onClick={() => handleNavClick('services')}>{s}</a>
                ))}
              </div>
            </div>

            <div>
              <h4>Contact</h4>
              <div>
                <div className="footer-contact-item">
                  <WhatsAppIcon style={{ width: 18, height: 18 }} />
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">+218 91 861 5094</a>
                </div>
                <div className="footer-contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>Noor Alshifa Alarabi</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 Noor Alshifa Alarabi. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a onClick={() => handleNavClick('home')}>Home</a>
              <a onClick={() => handleNavClick('about')}>About</a>
              <a onClick={() => handleNavClick('services')}>Services</a>
              <a onClick={() => handleNavClick('contact')}>Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ========== FLOATING WHATSAPP ========== */}
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" aria-label="Chat on WhatsApp">
        <span className="floating-whatsapp-tooltip">Chat with us!</span>
        <div className="floating-whatsapp-btn">
          <WhatsAppIcon />
        </div>
      </a>

      {/* ========== SCROLL TO TOP ========== */}
      <button
        className={`scroll-top ${scrollTopVisible ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
      </button>
    </>
  );
}
