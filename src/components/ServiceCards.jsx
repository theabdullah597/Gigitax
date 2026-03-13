import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Calculator, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const services = [
    {
        title: 'R&D Tax Credit Advisory',
        description: 'Strategic guidance on eligibility under SME and RDEC regimes, ensuring your projects meet the statutory definition of R&D.',
        icon: <Search size={28} />,
        link: '/rd-tax-credits'
    },
    {
        title: 'Technical Documentation',
        description: 'Structured articulation of scientific or technological advancement and uncertainty, avoiding generic templates or AI boilerplate.',
        icon: <FileText size={28} />,
        link: '/our-process'
    },
    {
        title: 'Financial Analysis',
        description: 'Detailed review of qualifying expenditure categories including staffing, subcontractors, software and cloud infrastructure.',
        icon: <Calculator size={28} />,
        link: '/rd-tax-credits'
    },
    {
        title: 'Enquiry Support',
        description: 'Technical review and structured response support in the event of HMRC compliance checks. Defense protocols built-in to every claim.',
        icon: <ShieldCheck size={28} />,
        link: '/contact'
    }
];

const ServiceCards = () => {
    const { isDark } = useDarkMode();

    const bg = isDark ? '#0a0f1e' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <section style={{ background: bg, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
            {/* Background pattern */}
            <div style={{ position: 'absolute', inset: 0, opacity: isDark ? 0.03 : 0.05, pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: '10%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)', borderRadius: '50%' }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <span style={{
                        display: 'inline-block', padding: '6px 16px',
                        background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.07)',
                        color: isDark ? GOLD : NAVY, borderRadius: '30px',
                        fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em',
                        textTransform: 'uppercase', marginBottom: '16px',
                        border: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(10,25,47,0.12)'}`
                    }}>
                        What We Do
                    </span>
                    <h2 style={{ color: textPrimary, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.025em' }}>We Turn Innovation Into Tax Relief</h2>
                    <p style={{ color: textSecondary, fontSize: '1.125rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
                        Digitax R&D Consultants specialises in preparing robust, compliant R&D tax credit claims. We combine technical analysis with financial precision.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{
                                background: cardBg, borderRadius: '20px', border: `1px solid ${border}`,
                                padding: '36px', display: 'flex', flexDirection: 'column',
                                transition: 'all 0.3s ease', cursor: 'default'
                            }}
                            whileHover={{ y: -6, borderColor: GOLD, boxShadow: `0 12px 32px ${isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.08)'}` }}
                        >
                            <div style={{
                                width: '56px', height: '56px', borderRadius: '14px',
                                background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.06)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: GOLD, marginBottom: '24px',
                                border: `1px solid ${isDark ? 'rgba(212,175,55,0.15)' : 'rgba(10,25,47,0.08)'}`
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ color: textPrimary, fontSize: '1.25rem', fontWeight: 800, marginBottom: '12px' }}>{service.title}</h3>
                            <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>
                                {service.description}
                            </p>
                            <Link to={service.link} style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                color: isDark ? GOLD : NAVY, fontWeight: 700,
                                fontSize: '0.875rem', textDecoration: 'none', transition: 'all 0.2s'
                            }}
                                onMouseEnter={e => e.currentTarget.style.gap = '12px'}
                                onMouseLeave={e => e.currentTarget.style.gap = '8px'}
                            >
                                Learn More <ArrowRight size={16} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceCards;
