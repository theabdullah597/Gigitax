import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, TrendingUp, ShieldCheck, Users, FileText, Database, Cloud, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page2.jpg';
import ProcessSteps from '../components/ProcessSteps';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const RDTaxCredits = () => {
    const { isDark } = useDarkMode();

    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const sectBg = isDark ? '#0f172a' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    const smePoints = [
        'Up to 86% enhancement on R&D expenditure (merged scheme: 86%)',
        'SMEs in loss can claim a cash credit up to 10% (or higher under ECRSC)',
        'Applies to companies with fewer than 500 employees and under €100m turnover',
    ];

    const rdecPoints = [
        'Available to large companies and some SMEs performing subcontracted-out R&D',
        'An above-the-line credit of 20% of qualifying R&D costs',
        'Contributes directly to pre-tax profit, improving reported earnings',
    ];

    const qualifyingCosts = [
        { icon: <Users size={24} />, title: 'Staff & Payroll', desc: 'Salaries, NIC, pension contributions for employees directly engaged in R&D activities.' },
        { icon: <FileText size={24} />, title: 'Subcontractors', desc: '65% of payments to unconnected subcontractors (restrictions apply under merged scheme).' },
        { icon: <TrendingUp size={24} />, title: 'Consumables', desc: 'Materials, utilities, and prototypes consumed or transformed in the R&D process.' },
        { icon: <Database size={24} />, title: 'Software Licenses', desc: 'Licensed software used directly in the qualifying R&D activities.' },
        { icon: <Cloud size={24} />, title: 'Cloud Computing', desc: 'Data storage and cloud compute costs directly associated with the R&D project.' },
        { icon: <ShieldCheck size={24} />, title: 'HMRC Compliance', desc: 'Professional fees for claim preparation (if handled by specialists like Digitax).' },
    ];

    return (
        <div style={{ background: bg }}>
            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0A192F 0%, #112240 100%)', paddingTop: '120px', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img src={bgImage} alt="" className="hero-bg-img" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
                </div>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none', backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212,175,55,0.4) 1px, transparent 0)', backgroundSize: '40px 40px' }} />

                <motion.div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)',
                        border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px',
                        color: GOLD, fontSize: '0.75rem', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px'
                    }}>
                        R&D Relief Guide
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Unlocking Innovation Capital
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '750px', margin: '0 auto' }}>
                        The UK's R&D Tax Credit schemes allow companies to recover up to 27% of their innovation costs, providing vital liquidity for growth.
                    </motion.p>
                    <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', marginTop: '40px' }}>
                        <Link to="/eligibility-checker" style={{ padding: '16px 32px', background: GOLD, color: NAVY, borderRadius: '10px', fontWeight: 800, textDecoration: 'none' }}>Check Eligibility</Link>
                        <Link to="/pricing" style={{ padding: '16px 32px', border: '1.5px solid rgba(255,255,255,0.2)', color: 'white', borderRadius: '10px', fontWeight: 700, textDecoration: 'none' }}>View Fee Structure</Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Who Qualifies Section */}
            <section style={{ padding: '96px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                        <span style={{ color: GOLD, fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Statutory Definition</span>
                        <h2 style={{ color: textPrimary, fontSize: '2.5rem', fontWeight: 900, marginTop: '12px' }}>Do You Qualify?</h2>
                        <div style={{ width: '60px', height: '4px', background: GOLD, margin: '24px auto' }} />
                        <p style={{ color: textSecondary, fontSize: '1.125rem', lineHeight: 1.8, maxWidth: '650px', margin: '0 auto' }}>
                            R&D relief applies when a UK-registered company undertakes projects that seek to advance science or technology by overcoming genuine technical uncertainty.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '32px' }}>
                        {[
                            { title: 'Technical Uncertainty', desc: 'The project must attempt to resolve a problem where the solution is genuinely uncertain — not already known in the industry.', icon: <TrendingUp size={24} /> },
                            { title: 'Systematic Investigation', desc: 'There must be a structured process of experimentation, prototyping, or analysis undertaken to resolve the uncertainty.', icon: <FileText size={24} /> },
                            { title: 'UK CT Registered', desc: 'The company must be subject to UK Corporation Tax and have incurred allowable R&D expenditure in the relevant accounting period.', icon: <Building2 size={24} /> },
                        ].map((item, i) => (
                            <motion.div key={i} style={{ background: cardBg, borderRadius: '20px', border: `1px solid ${border} `, padding: '40px', position: 'relative' }}
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, marginBottom: '24px' }}>
                                    {item.icon || (i + 1)}
                                </div>
                                <h3 style={{ color: textPrimary, fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px' }}>{item.title}</h3>
                                <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.7 }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Scheme Grid */}
            <section style={{ background: sectBg, padding: '100px 0', borderTop: `1px solid ${border} `, borderBottom: `1px solid ${border} ` }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                        <h2 style={{ color: textPrimary, fontSize: '2.25rem', fontWeight: 900 }}>Merged Scheme vs SME Intensive</h2>
                        <p style={{ color: textSecondary, mt: '12px' }}>From April 2024, HMRC has unified most R&D claims into a single Merged Scheme (RDEC rate).</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))', gap: '32px' }}>
                        {[
                            { title: 'SME / Intensive ECRSC', points: smePoints, highlight: 'High Intensity Rate' },
                            { title: 'RDEC (Merged Scheme)', points: rdecPoints, highlight: 'Standard Rate' },
                        ].map((scheme, idx) => (
                            <motion.div key={idx} style={{ background: cardBg, borderRadius: '24px', border: `1px solid ${border} `, padding: '48px', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '12px 24px', background: GOLD, color: NAVY, fontWeight: 800, fontSize: '0.75rem', borderBottomLeftRadius: '20px' }}>{scheme.highlight}</div>
                                <h3 style={{ color: textPrimary, fontSize: '1.75rem', fontWeight: 850, marginBottom: '32px' }}>{scheme.title}</h3>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {scheme.points.map((p, i) => (
                                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', fontSize: '1rem', color: textPrimary, fontWeight: 500 }}>
                                            <CheckCircle2 size={20} style={{ color: GOLD, flexShrink: 0, marginTop: '2px' }} />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Qualifying Costs Grid */}
            <section style={{ padding: '96px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                        <span style={{ color: GOLD, fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Cost Categories</span>
                        <h2 style={{ color: textPrimary, fontSize: '2.5rem', fontWeight: 900, marginTop: '12px' }}>What Can Be Claimed?</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
                        {qualifyingCosts.map((cost, i) => (
                            <motion.div key={i} style={{ background: cardBg, borderRadius: '20px', border: `1px solid ${border} `, padding: '32px', transition: 'all 0.3s ease' }}
                                whileHover={{ y: -5, borderColor: GOLD }}>
                                <div style={{ color: GOLD, marginBottom: '20px' }}>{cost.icon}</div>
                                <h4 style={{ color: textPrimary, fontWeight: 800, marginBottom: '12px' }}>{cost.title}</h4>
                                <p style={{ color: textSecondary, fontSize: '0.875rem', lineHeight: 1.7 }}>{cost.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default RDTaxCredits;
