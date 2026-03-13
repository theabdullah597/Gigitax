import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Calculator, ShieldCheck, Send, CheckCircle2 } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const steps = [
    { icon: <Search size={24} />, title: 'Discovery & Scoping', desc: 'We assess your projects, identify qualifying activities, and determine eligibility through structured technical discussions.', delay: 0.1 },
    { icon: <FileText size={24} />, title: 'Technical Deep Dive', desc: 'We document scientific or technological uncertainties and the advancement sought by your competent professionals.', delay: 0.2 },
    { icon: <Calculator size={24} />, title: 'Cost Analysis', desc: 'We calculate eligible staff, subcontractor, software, and consumable costs using defensible apportionment methods.', delay: 0.3 },
    { icon: <ShieldCheck size={24} />, title: 'Technical Report & AIF', desc: 'We prepare a structured technical narrative and complete the Additional Information Form for absolute HMRC transparency.', delay: 0.4 },
    { icon: <Send size={24} />, title: 'Submission & Support', desc: 'We support CT600L submission and actively manage any HMRC queries if required, with built-in enquiry defence.', delay: 0.5 },
];

const ProcessSteps = () => {
    const { isDark } = useDarkMode();
    const bg = isDark ? '#050d1a' : '#0A192F';
    const cardBg = isDark ? '#0f172a' : 'rgba(255,255,255,0.05)';
    const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.08)';
    const cardHover = isDark ? 'rgba(212,175,55,0.2)' : 'rgba(212,175,55,0.2)';

    return (
        <section style={{ background: bg, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
            {/* Background grid */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.03) 1px, transparent 1px)', backgroundSize: '50px 50px', pointerEvents: 'none' }} />

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '72px' }}>
                    <div style={{ display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: '30px', color: GOLD, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>
                        How It Works
                    </div>
                    <h2 style={{ color: 'white', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.025em' }}>A Structured Methodology</h2>
                    <p style={{ color: '#94a3b8', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.8 }}>
                        Our established 5-step process ensures technical qualification, robust evidence gathering, and strict compliance with HMRC's enhanced requirements.
                    </p>
                </div>

                {/* Steps — staggered grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                    {steps.map((step, i) => (
                        <motion.div key={i}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: step.delay }} viewport={{ once: true }}
                            style={{
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                borderRadius: '20px', padding: '32px',
                                position: 'relative', overflow: 'hidden',
                                cursor: 'default',
                                transition: 'all 0.3s ease',
                            }}
                            whileHover={{ scale: 1.02, borderColor: 'rgba(212,175,55,0.4)' }}>
                            {/* Top gradient accent */}
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)', opacity: 0.5 }} />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: `rgba(212,175,55,0.12)`, border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, flexShrink: 0 }}>
                                    {step.icon}
                                </div>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'rgba(255,255,255,0.06)', lineHeight: 1, letterSpacing: '-0.03em' }}>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </div>
                            <h3 style={{ color: 'white', fontSize: '1.125rem', fontWeight: 700, marginBottom: '10px' }}>{step.title}</h3>
                            <p style={{ color: '#94a3b8', fontSize: '0.9375rem', lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                        </motion.div>
                    ))}

                    {/* 5-step is odd, so fill last cell with a CTA card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }} viewport={{ once: true }}
                        style={{ background: 'rgba(212,175,55,0.08)', border: '1px dashed rgba(212,175,55,0.3)', borderRadius: '20px', padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                        <CheckCircle2 size={36} color={GOLD} style={{ marginBottom: '16px' }} />
                        <h4 style={{ color: 'white', fontWeight: 700, marginBottom: '8px', fontSize: '1rem' }}>Ready to Start?</h4>
                        <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7 }}>Free eligibility review. No obligation.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSteps;
