import React from 'react';
import { motion } from 'framer-motion';
import { Check, Cpu, FlaskConical, Zap, Building2, Leaf, UtensilsCrossed, Microscope, Wifi, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { ArrowRight } from 'lucide-react';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const industries = [
    { name: 'Software & AI', description: 'Custom platforms, ML models, automation systems, DevOps optimisation.', icon: <Cpu size={28} />, qualifies: ['Novel algorithm development', 'AI/ML model training', 'Cloud architecture innovation'] },
    { name: 'Engineering & Manufacturing', description: 'Process optimisation, material experimentation, mechanical innovation.', icon: <Zap size={28} />, qualifies: ['New materials testing', 'Production process R&D', 'Equipment design'] },
    { name: 'Construction', description: 'New build methodologies, structural innovation, proprietary safety systems.', icon: <Building2 size={28} />, qualifies: ['Structural analysis innovation', 'BIM/digital twin development', 'Novel materials testing'] },
    { name: 'Energy & Cleantech', description: 'Efficiency modelling, renewable systems, energy optimisation platforms.', icon: <Leaf size={28} />, qualifies: ['Renewable energy solutions', 'Grid optimisation systems', 'Carbon capture technology'] },
    { name: 'Pharmaceuticals & Life Sciences', description: 'Drug discovery, clinical trials, bioprocess engineering.', icon: <Microscope size={28} />, qualifies: ['Drug formulation R&D', 'Clinical trial innovation', 'Diagnostic tools'] },
    { name: 'Food & Beverage', description: 'Shelf-life experimentation, formulation trials, process engineering.', icon: <UtensilsCrossed size={28} />, qualifies: ['Novel ingredient testing', 'Process improvement trials', 'Packaging innovation'] },
];

const IndustryCards = () => {
    const { isDark } = useDarkMode();
    const bg = isDark ? '#0a0f1e' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <section style={{ background: bg, padding: '96px 0', borderTop: `1px solid ${border}` }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <span style={{ display: 'inline-block', padding: '6px 16px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.07)', color: isDark ? GOLD : NAVY, borderRadius: '30px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px', border: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(10,25,47,0.12)'}` }}>
                        Who We Help
                    </span>
                    <h2 style={{ color: textPrimary, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.025em', marginBottom: '14px' }}>Industries We Support</h2>
                    <p style={{ color: textSecondary, fontSize: '1.0625rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.8 }}>
                        We advise companies across diverse sectors, ensuring each engagement is tailored to the specific technological context of your industry.
                    </p>
                </div>

                {/* Cards grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
                    {industries.map((ind, i) => (
                        <motion.div key={i}
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }}
                            style={{ background: cardBg, borderRadius: '20px', border: `1px solid ${border}`, padding: '28px', transition: 'all 0.3s ease', cursor: 'default' }}
                            whileHover={{ y: -4, borderColor: `rgba(212,175,55,0.4)`, boxShadow: `0 12px 32px rgba(0,0,0,${isDark ? '0.3' : '0.08'})` }}>

                            {/* Icon */}
                            <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: isDark ? 'rgba(212,175,55,0.08)' : 'rgba(10,25,47,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, marginBottom: '16px', border: `1px solid ${isDark ? 'rgba(212,175,55,0.15)' : 'rgba(10,25,47,0.08)'}` }}>
                                {ind.icon}
                            </div>

                            <h3 style={{ color: textPrimary, fontWeight: 800, fontSize: '1.0625rem', marginBottom: '8px' }}>{ind.name}</h3>
                            <p style={{ color: textSecondary, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '16px' }}>{ind.description}</p>

                            {/* Qualifying items */}
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                {ind.qualifies.map((q, qi) => (
                                    <li key={qi} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: isDark ? '#64748b' : '#94a3b8', fontWeight: 500 }}>
                                        <Check size={12} color={GOLD} strokeWidth={3} /> {q}
                                    </li>
                                ))}
                            </ul>

                            <Link to="/sectors" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8125rem', fontWeight: 700, color: isDark ? '#93c5fd' : NAVY, textDecoration: 'none', transition: 'gap 0.2s' }}
                                onMouseEnter={e => { e.currentTarget.style.color = GOLD; }}
                                onMouseLeave={e => { e.currentTarget.style.color = isDark ? '#93c5fd' : NAVY; }}>
                                See Full Sector Guide <ArrowRight size={13} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustryCards;
