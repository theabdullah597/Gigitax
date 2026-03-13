import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight, Cpu, Zap, Building2, CheckCircle2 } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page5.jpg';
import CaseStudyCards from '../components/CaseStudyCards';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const cases = [
    {
        sector: 'Software & AI',
        icon: <Cpu size={24} />,
        title: 'SaaS Platform Overcomes Data Consistency Challenge',
        challenge: 'A 45-person SaaS company needed to synchronise legacy on-premise ERP data with a new cloud-native platform in real time. Standard ETL solutions failed due to schema conflicts.',
        solution: 'We identified the custom-built data translation layer as the qualifying R&D, documenting the technical uncertainties in synchronisation logic that a competent professional could not easily resolve.',
        credit: '£87,000',
        period: '2 Accounting Periods',
        tag: 'Development & QA'
    },
    {
        sector: 'Engineering',
        icon: <Zap size={24} />,
        title: 'Precision Manufacturer Develops Novel Alloy Process',
        challenge: 'An engineering subcontractor needed to develop a new high-temperature alloy welding process to meet aerospace tolerances, with no existing commercial solution available.',
        solution: 'Our engineering consultant documented the iterative trials, failure analysis reports, and eventual breakthrough as a defensible R&D narrative meeting the competent professional standard.',
        credit: '£132,000',
        period: '1 Accounting Period',
        tag: 'Process Innovation'
    },
    {
        sector: 'Construction',
        icon: <Building2 size={24} />,
        title: 'Contractor Develops Bespoke Ground Stabilisation Method',
        challenge: 'A specialist contractor faced genuinely uncertain ground conditions on a brownfield site. Standard piling methods were technically inadequate; a new hybrid solution was required.',
        solution: 'We captured the iterative testing regime, engineering calculations, and documented departed-from-standard-practice as qualifying R&D under the competent professional test.',
        credit: '£64,000',
        period: '1 Accounting Period',
        tag: 'Structural R&D'
    },
];

const CaseStudies = () => {
    const { isDark } = useDarkMode();

    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const sectBg = isDark ? '#0f172a' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <div style={{ background: bg }}>
            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0A192F 0%, #112240 100%)', paddingTop: '120px', paddingBottom: '100px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img src={bgImage} alt="" className="hero-bg-img" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
                </div>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', top: '10%', left: '10%', width: '400px', height: '400px', background: GOLD, borderRadius: '50%', filter: 'blur(120px)' }} />
                </div>

                <motion.div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)',
                        border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px',
                        color: GOLD, fontSize: '0.75rem', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px'
                    }}>
                        Proven Results
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Success Stories & Impact
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '750px', margin: '0 auto' }}>
                        Real results for real UK businesses. All examples are anonymised to protect client confidentiality while providing insights into qualifying activities.
                    </motion.p>
                </motion.div>
            </section>

            {/* Stats Summary */}
            <section style={{ background: sectBg, borderBottom: `1px solid ${border}`, padding: '40px 0' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
                        {[
                            { value: '£2.8M+', label: 'Total Relief Secured' },
                            { value: '99%', label: 'Claim Acceptance Rate' },
                            { value: '47+', label: 'Successful Engagements' },
                        ].map((stat, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: textPrimary, marginBottom: '4px' }}>{stat.value}</div>
                                <div style={{ fontSize: '0.8125rem', color: textSecondary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies List */}
            <section style={{ padding: '96px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                        {cases.map((c, i) => (
                            <motion.div
                                key={i}
                                style={{
                                    background: cardBg, borderRadius: '28px', border: `1px solid ${border}`,
                                    padding: '48px', position: 'relative', overflow: 'hidden'
                                }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                whileHover={{ borderColor: GOLD }}
                            >
                                <div style={{ display: 'flex', flexDirection: 'column', lg: 'row', gap: '48px' }} className="flex flex-col lg:flex-row">
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                                            <div style={{ color: GOLD }}>{c.icon}</div>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: GOLD, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{c.sector}</span>
                                            <span style={{ height: '4px', width: '4px', background: border, borderRadius: '50%' }} />
                                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: textSecondary }}>{c.tag}</span>
                                        </div>
                                        <h3 style={{ color: textPrimary, fontSize: '1.875rem', fontWeight: 900, marginBottom: '28px', lineHeight: 1.25 }}>{c.title}</h3>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
                                            <div>
                                                <h4 style={{ fontSize: '0.75rem', fontWeight: 800, color: textPrimary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span style={{ width: '8px', height: '2px', background: GOLD }} />
                                                    The Challenge
                                                </h4>
                                                <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.75, margin: 0 }}>{c.challenge}</p>
                                            </div>
                                            <div>
                                                <h4 style={{ fontSize: '0.75rem', fontWeight: 800, color: textPrimary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span style={{ width: '8px', height: '2px', background: GOLD }} />
                                                    Digitax Solution
                                                </h4>
                                                <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.75, margin: 0 }}>{c.solution}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{
                                        lg: 'width: 280px', background: isDark ? 'rgba(212,175,55,0.05)' : '#f8fafc',
                                        borderRadius: '20px', padding: '40px', textAlign: 'center', border: `1px solid ${border}`,
                                        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                                        flexShrink: 0
                                    }} className="lg:w-72">
                                        <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: isDark ? 'rgba(212,175,55,0.1)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, marginBottom: '20px', boxShadow: isDark ? 'none' : '0 4px 12px rgba(0,0,0,0.05)' }}>
                                            <TrendingUp size={28} />
                                        </div>
                                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: textPrimary, marginBottom: '4px' }}>{c.credit}</div>
                                        <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Tax Credit Secured</p>
                                        <div style={{ padding: '6px 16px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.05)', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800, color: isDark ? GOLD : NAVY }}>{c.period}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Qualification CTA */}
            <section style={{ background: sectBg, padding: '100px 0', borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                        <h2 style={{ color: textPrimary, fontSize: '2.25rem', fontWeight: 900, marginBottom: '20px' }}>Could Your Business Feature Here?</h2>
                        <p style={{ color: textSecondary, fontSize: '1.125rem', lineHeight: 1.8, marginBottom: '40px' }}>
                            Most companies are unaware of the full scope of their qualifying R&D activities. Take our 2nd-minute assessment for a rapid indication of potential relief.
                        </p>
                        <Link to="/eligibility-checker" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            padding: '16px 40px', background: GOLD, color: NAVY,
                            fontWeight: 800, fontSize: '1.0625rem', borderRadius: '12px',
                            textDecoration: 'none', boxShadow: `0 10px 30px ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(212,175,55,0.3)'}`
                        }}>
                            Check My Eligibility <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default CaseStudies;
