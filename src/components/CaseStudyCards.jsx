import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Clock, CheckCircle2, Cpu, Wrench, Building2, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const SECTOR_ICONS = { Technology: <Cpu size={18} />, Manufacturing: <Wrench size={18} />, Construction: <Building2 size={18} />, Pharma: <Microscope size={18} /> };

const caseStudies = [
    { companyType: 'Software Development Firm', challenge: 'Scaling a real-time analytics engine and mitigating data bottlenecks across distributed cloud infrastructure.', benefit: '£87,000', timeline: '8 weeks', tag: 'Technology' },
    { companyType: 'Engineering Company', challenge: 'Developing a new load-bearing composite material under extreme stress testing conditions for aerospace applications.', benefit: '£132,000', timeline: '10 weeks', tag: 'Manufacturing' },
    { companyType: 'Construction Tech Firm', challenge: 'Creating proprietary structural optimisation software for complex bespoke builds and parametric modelling.', benefit: '£64,000', timeline: '6 weeks', tag: 'Construction' },
];

const CaseStudyCards = () => {
    const { isDark } = useDarkMode();
    const bg = isDark ? '#0f172a' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <section style={{ background: bg, padding: '96px 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '56px', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <span style={{ display: 'inline-block', padding: '6px 16px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.07)', color: isDark ? GOLD : NAVY, borderRadius: '30px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '14px', border: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(10,25,47,0.12)'}` }}>
                            Proven Results
                        </span>
                        <h2 style={{ color: textPrimary, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.025em', marginBottom: '12px' }}>Maximising Legitimate Relief</h2>
                        <p style={{ color: textSecondary, fontSize: '1.0625rem', maxWidth: '480px', lineHeight: 1.7 }}>Defensible, robust claims that secure significant benefits without risking compliance.</p>
                    </div>
                    <Link to="/case-studies" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 22px', border: `1.5px solid ${border}`, borderRadius: '10px', color: textPrimary, fontWeight: 700, textDecoration: 'none', fontSize: '0.9375rem', background: 'transparent', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = textPrimary; }}>
                        View All Cases <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Cards grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                    {caseStudies.map((study, i) => (
                        <motion.div key={i}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                            style={{
                                background: cardBg, borderRadius: '20px', border: `1px solid ${border}`,
                                padding: '32px', overflow: 'hidden', position: 'relative',
                                display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                            }}
                            whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.1)', borderColor: `rgba(212,175,55,0.3)` }}>

                            {/* Top gradient line */}
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #0A192F, #D4AF37)' }} />

                            {/* Tag */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 12px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.06)', color: isDark ? GOLD : NAVY, borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700 }}>
                                    {SECTOR_ICONS[study.tag]} {study.tag}
                                </span>
                                <TrendingUp size={18} color={GOLD} />
                            </div>

                            <h3 style={{ color: textPrimary, fontSize: '1.125rem', fontWeight: 700, marginBottom: '12px' }}>{study.companyType}</h3>
                            <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.7, flex: 1, marginBottom: '24px' }}>{study.challenge}</p>

                            {/* Metrics footer */}
                            <div style={{ paddingTop: '20px', borderTop: `1px solid ${border}`, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: textSecondary, fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                                        <CheckCircle2 size={12} color={GOLD} /> Claim Outcome
                                    </div>
                                    <div style={{ fontSize: '1.25rem', fontWeight: 900, color: GOLD }}>{study.benefit}</div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: textSecondary, fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                                        <Clock size={12} /> Timeline
                                    </div>
                                    <div style={{ color: textPrimary, fontSize: '1.25rem', fontWeight: 900 }}>{study.timeline}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudyCards;
