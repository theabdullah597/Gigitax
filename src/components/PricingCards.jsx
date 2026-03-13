import React from 'react';
import { motion } from 'framer-motion';
import { Check, Shield, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';
const GOLD_DARK = '#996515';

const plans = [
    {
        name: 'Fixed Fee',
        icon: <Shield size={22} />,
        description: 'Ideal for established companies seeking cost certainty and predictable budgeting.',
        features: ['Technical report preparation', 'AIF completion & review', 'Comprehensive cost analysis', 'Submission support', 'Enquiry defence guidance'],
    },
    {
        name: 'Hybrid Model',
        icon: <Star size={22} />,
        description: 'A balanced approach with a reduced fixed base fee alongside a small performance component.',
        isPopular: true,
        features: ['Everything in Fixed Fee', 'Reduced upfront capital outlay', 'Aligned incentives for maximisation', 'Direct senior partner access', 'Priority scoping sessions'],
    },
    {
        name: 'Success-Based',
        icon: <Zap size={22} />,
        description: 'Our fees are calculated as a percentage only based on the final benefit you receive.',
        features: ['No upfront costs', 'Full technical report & AIF', 'Detailed cost analysis', 'HMRC submission support', 'Risk-free engagement'],
    },
];

const PricingCards = () => {
    const { isDark } = useDarkMode();
    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const regularCardBg = isDark ? '#1e293b' : '#f8fafc';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <section style={{ background: bg, padding: '96px 0', borderTop: `1px solid ${border}` }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <span style={{ display: 'inline-block', padding: '6px 16px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.07)', color: isDark ? GOLD : NAVY, borderRadius: '30px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px', border: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(10,25,47,0.12)'}` }}>
                        Fee Structures
                    </span>
                    <h2 style={{ color: textPrimary, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 900, letterSpacing: '-0.025em', marginBottom: '14px' }}>Transparent Pricing Options</h2>
                    <p style={{ color: textSecondary, fontSize: '1.0625rem', maxWidth: '540px', margin: '0 auto', lineHeight: 1.8 }}>
                        Structured engagements tailored to your risk preference. All packages include comprehensive documentation, methodology reporting, and complete AIF support.
                    </p>
                </div>

                {/* Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
                    {plans.map((plan, i) => (
                        <motion.div key={i}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                            style={{
                                background: plan.isPopular ? 'linear-gradient(145deg, #0A192F, #112240)' : regularCardBg,
                                borderRadius: '24px',
                                border: plan.isPopular ? `2px solid ${GOLD}` : `1px solid ${border}`,
                                padding: '36px',
                                display: 'flex', flexDirection: 'column',
                                position: 'relative', overflow: 'hidden',
                                boxShadow: plan.isPopular ? '0 20px 60px rgba(10,25,47,0.3)' : 'none',
                                transform: plan.isPopular ? 'scale(1.03)' : 'scale(1)',
                            }}>

                            {plan.isPopular && (
                                <div style={{ position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%)', padding: '5px 18px', background: GOLD, color: NAVY, fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '0 0 12px 12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <Shield size={12} /> Recommended
                                </div>
                            )}

                            {/* Plan icon + name */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', marginTop: plan.isPopular ? '16px' : '0' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: plan.isPopular ? 'rgba(212,175,55,0.15)' : (isDark ? 'rgba(212,175,55,0.08)' : 'rgba(10,25,47,0.07)'), display: 'flex', alignItems: 'center', justifyContent: 'center', color: plan.isPopular ? GOLD : (isDark ? GOLD : NAVY), border: `1px solid ${plan.isPopular ? 'rgba(212,175,55,0.25)' : border}` }}>
                                    {plan.icon}
                                </div>
                                <h3 style={{ color: plan.isPopular ? 'white' : textPrimary, fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>{plan.name}</h3>
                            </div>

                            <p style={{ color: plan.isPopular ? '#94a3b8' : textSecondary, fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '24px', minHeight: '60px' }}>{plan.description}</p>

                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                                {plan.features.map((feat, fi) => (
                                    <li key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: plan.isPopular ? '#cbd5e1' : textSecondary, fontSize: '0.9375rem' }}>
                                        <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: plan.isPopular ? 'rgba(212,175,55,0.15)' : (isDark ? 'rgba(212,175,55,0.08)' : 'rgba(10,25,47,0.07)'), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                                            <Check size={11} color={GOLD} strokeWidth={3} />
                                        </span>
                                        {feat}
                                    </li>
                                ))}
                            </ul>

                            <Link to="/contact" style={{
                                display: 'block', textAlign: 'center', padding: '14px',
                                background: plan.isPopular ? GOLD : 'transparent',
                                color: plan.isPopular ? NAVY : (isDark ? '#93c5fd' : NAVY),
                                border: `1.5px solid ${plan.isPopular ? GOLD : border}`,
                                borderRadius: '10px', fontWeight: 800, fontSize: '0.9375rem',
                                textDecoration: 'none', transition: 'all 0.2s',
                            }}
                                onMouseEnter={e => { if (!plan.isPopular) { e.currentTarget.style.background = isDark ? '#1e293b' : NAVY; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = NAVY; } else { e.currentTarget.style.opacity = '0.88'; } }}
                                onMouseLeave={e => { if (!plan.isPopular) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = isDark ? '#93c5fd' : NAVY; e.currentTarget.style.borderColor = border; } else { e.currentTarget.style.opacity = '1'; } }}>
                                Request Fee Proposal
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Disclaimer */}
                <div style={{ textAlign: 'center', marginTop: '40px', maxWidth: '680px', margin: '40px auto 0', padding: '20px 24px', background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc', borderRadius: '14px', border: `1px solid ${border}` }}>
                    <p style={{ color: isDark ? '#475569' : '#94a3b8', fontSize: '0.8125rem', lineHeight: 1.8, margin: 0 }}>
                        All prices are exclusive of VAT. Our fee structure is agreed and confirmed in writing before any work commences. We reserve the right to decline engagements where qualifying criteria are not met.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PricingCards;
