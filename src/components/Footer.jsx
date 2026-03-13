import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';
import { ArrowUpRight } from 'lucide-react';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const serviceLinks = [
    { label: 'R&D Tax Advisory', path: '/rd-tax-credits' },
    { label: 'AIF Preparation', path: '/our-process' },
    { label: 'Technical Narratives', path: '/our-process' },
    { label: 'Enquiry Support', path: '/contact' },
    { label: 'Claim Review & Rescue', path: '/contact' },
];

const companyLinks = [
    { label: 'Our Methodology', path: '/our-process' },
    { label: 'Industries We Serve', path: '/sectors' },
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Resources', path: '/resources' },
    { label: 'About Digitax', path: '/about' },
];

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer style={{ background: NAVY, color: '#94a3b8' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '72px 24px 0' }}>

                {/* Main Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', paddingBottom: '56px' }}>

                    {/* Brand — Logo only */}
                    <div>
                        <Link to="/" style={{ display: 'inline-block', marginBottom: '24px', background: 'white', borderRadius: '16px', padding: '12px 24px', lineHeight: 0 }}>
                            <img src={logo} alt="Digitax R&D Consultants" style={{ height: '50px', width: 'auto', objectFit: 'contain' }} />
                        </Link>
                        <p style={{ fontSize: '0.875rem', lineHeight: '1.8', color: '#64748b', marginBottom: 0 }}>
                            Specialist R&D tax advisory for innovative UK businesses. Technically rigorous. HMRC-aligned. Compliance-first.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 style={{ color: 'white', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '20px' }}>Services</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px' }}>
                            {serviceLinks.map(item => (
                                <li key={item.label}>
                                    <Link to={item.path} style={{ color: '#64748b', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s', fontWeight: 500 }}
                                        onMouseEnter={e => e.currentTarget.style.color = GOLD}
                                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 style={{ color: 'white', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '20px' }}>Company</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px' }}>
                            {companyLinks.map(item => (
                                <li key={item.label}>
                                    <Link to={item.path} style={{ color: '#64748b', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s', fontWeight: 500 }}
                                        onMouseEnter={e => e.currentTarget.style.color = GOLD}
                                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Start */}
                    <div>
                        <h4 style={{ color: 'white', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '20px' }}>Get Started</h4>
                        <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.8, marginBottom: '20px' }}>
                            Take a 2-minute eligibility check to discover your R&D tax credit potential.
                        </p>
                        <Link to="/eligibility-checker" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '6px',
                            padding: '10px 20px', background: GOLD, color: NAVY,
                            fontWeight: 800, fontSize: '0.875rem', borderRadius: '8px',
                            textDecoration: 'none', transition: 'all 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(212,175,55,0.3)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                            Check Eligibility <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>

                {/* Bottom */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '28px 0' }}>
                    <div style={{ maxWidth: '700px', margin: '0 auto 24px', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '8px' }}>Compliance Commitment</p>
                        <p style={{ fontSize: '0.75rem', color: '#334155', lineHeight: 1.8, margin: 0 }}>
                            Digitax R&D Consultants provides advisory services in accordance with current UK tax legislation and HMRC guidance. Past claim values are indicative and not guaranteed.
                        </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                        <p style={{ fontSize: '0.8rem', color: '#334155', margin: 0 }}>
                            &copy; {year} Digitax R&D Consultants Ltd. All rights reserved.
                        </p>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <a href="#" style={{ fontSize: '0.8rem', color: '#334155', textDecoration: 'none' }}
                                onMouseEnter={e => e.currentTarget.style.color = GOLD}
                                onMouseLeave={e => e.currentTarget.style.color = '#334155'}>Privacy Policy</a>
                            <a href="#" style={{ fontSize: '0.8rem', color: '#334155', textDecoration: 'none' }}
                                onMouseEnter={e => e.currentTarget.style.color = GOLD}
                                onMouseLeave={e => e.currentTarget.style.color = '#334155'}>Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
