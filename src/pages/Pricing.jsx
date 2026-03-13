import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Star, Info, AlertCircle } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page4.jpg';
import PricingCards from '../components/PricingCards';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const plans = [
    {
        name: 'Fixed Fee',
        tagline: 'Predictable & Transparent',
        price: 'From £2,995',
        unit: 'per claim',
        description: 'Ideal for SMEs with straightforward R&D activities and established technical records.',
        features: [
            'Free eligibility scoping call',
            'Technical narrative (AIF-ready)',
            'Full financial computation',
            'CT600L preparation',
            'Accountant liaison service',
        ],
        highlight: false,
    },
    {
        name: 'Hybrid Model',
        tagline: 'Balanced Risk Sharing',
        price: '£995 + 10%',
        unit: 'of credit secured',
        description: 'Our most popular model, aligning our incentives with your claim success.',
        features: [
            'All Fixed Fee deliverables',
            'Priority 21-day turnaround',
            'Dedicated technical consultant',
            '12-month enquiry support',
            'Multi-year claim identification',
        ],
        highlight: true,
    },
    {
        name: 'Success Only',
        tagline: 'Zero Upfront Risk',
        price: '15–20%',
        unit: 'of credit secured',
        description: 'Pure performance-based model. We only succeed when you do.',
        features: [
            'All Hybrid deliverables',
            'Zero upfront commitment',
            'Comprehensive HMRC defence',
            'Retrospective audit (2 years)',
            'Annual strategy consultation',
        ],
        highlight: false,
    },
];

const Pricing = () => {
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
                <div style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', top: '10%', right: '10%', width: '400px', height: '400px', background: GOLD, borderRadius: '50%', filter: 'blur(120px)' }} />
                </div>

                <motion.div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)',
                        border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px',
                        color: GOLD, fontSize: '0.75rem', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px'
                    }}>
                        Pricing & Engagement
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Flexible Value-Based Fees
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '750px', margin: '0 auto' }}>
                        We offer transparent engagement models designed to align with your cash flow and risk appetite. No hidden charges. Always agreed upfront.
                    </motion.p>
                </motion.div>
            </section>

            {/* Plans Grid */}
            <section style={{ padding: '96px 0', position: 'relative' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                    <motion.div
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '32px', alignItems: 'stretch' }}
                        initial="hidden" animate="visible" variants={stagger}
                    >
                        {plans.map((plan, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                style={{
                                    background: plan.highlight ? (isDark ? '#1e3a5f' : '#0A192F') : cardBg,
                                    borderRadius: '28px', border: plan.highlight ? `2px solid ${GOLD}` : `1px solid ${border}`,
                                    padding: '48px', display: 'flex', flexDirection: 'column',
                                    transition: 'all 0.3s ease', position: 'relative',
                                    boxShadow: plan.highlight ? `0 20px 50px rgba(0,0,0,0.2)` : 'none'
                                }}
                                whileHover={{ y: -8 }}
                            >
                                {plan.highlight && (
                                    <div style={{
                                        position: 'absolute', top: '18px', right: '18px',
                                        background: GOLD, color: NAVY, padding: '4px 14px',
                                        borderRadius: '20px', fontSize: '0.7rem', fontWeight: 800,
                                        display: 'flex', alignItems: 'center', gap: '4px', textTransform: 'uppercase'
                                    }}>
                                        <Star size={10} fill={NAVY} /> Most Popular
                                    </div>
                                )}

                                <p style={{ color: GOLD, fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>{plan.tagline}</p>
                                <h3 style={{ color: plan.highlight ? 'white' : textPrimary, fontSize: '1.75rem', fontWeight: 900, marginBottom: '24px' }}>{plan.name}</h3>

                                <div style={{ marginBottom: '24px' }}>
                                    <span style={{ fontSize: '2.5rem', fontWeight: 900, color: plan.highlight ? 'white' : textPrimary }}>{plan.price}</span>
                                    <span style={{ fontSize: '0.875rem', color: plan.highlight ? '#94a3b8' : textSecondary, marginLeft: '8px' }}>{plan.unit}</span>
                                </div>

                                <p style={{ color: plan.highlight ? '#cbd5e1' : textSecondary, fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '32px', minHeight: '52px' }}>{plan.description}</p>

                                <div style={{ marginBottom: '40px', flex: 1 }}>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        {plan.features.map((f, j) => (
                                            <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.875rem', color: plan.highlight ? 'white' : textPrimary, fontWeight: 500 }}>
                                                <Check size={18} style={{ color: GOLD, flexShrink: 0 }} />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link to="/contact" style={{
                                    display: 'block', textAlign: 'center', padding: '16px',
                                    background: plan.highlight ? GOLD : (isDark ? 'rgba(212,175,55,0.1)' : NAVY),
                                    color: plan.highlight ? NAVY : 'white',
                                    borderRadius: '12px', fontWeight: 800, textDecoration: 'none',
                                    transition: 'all 0.2s'
                                }}>
                                    Get Started
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Disclaimer section - FIXED ALIGNMENT */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} viewport={{ once: true }}
                        style={{ marginTop: '64px', padding: '32px', background: isDark ? 'rgba(212,175,55,0.03)' : '#f1f5f9', borderRadius: '20px', border: `1px solid ${border}` }}
                    >
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                            <Info size={24} color={GOLD} style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div>
                                <h4 style={{ color: textPrimary, fontWeight: 800, fontSize: '1rem', marginBottom: '8px' }}>Important Terms & Conditions</h4>
                                <p style={{ color: textSecondary, fontSize: '0.875rem', lineHeight: 1.7, margin: 0 }}>
                                    All prices are exclusive of VAT at the prevailing rate. Our fee structure is explicitly agreed and confirmed in writing via a standard engagement letter before any technical or financial work commences. Digitax R&D Consultants reserves the right to decline any engagement where statutory qualifying criteria are not substantially met, protecting both our and your reputation with HMRC.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Compliance Note */}
            <section style={{ background: sectBg, padding: '80px 0', borderTop: `1px solid ${border}` }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <AlertCircle size={28} color={GOLD} />
                        </div>
                    </div>
                    <h3 style={{ color: textPrimary, fontSize: '1.5rem', fontWeight: 900, marginBottom: '16px' }}>No Hidden Costs. No Speculative Claims.</h3>
                    <p style={{ color: textSecondary, fontSize: '1.0625rem', lineHeight: 1.8, marginBottom: 0 }}>
                        Unlike volume R&D shops, we don't hide costs in technical drafting or "administration" fees. Our fee covers the end-to-end process, including technical defense of the work we produce.
                    </p>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default Pricing;
