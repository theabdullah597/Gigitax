import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, FileSearch, BarChart3, Lightbulb, Users } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const WhyDigitax = () => {
    const { isDark } = useDarkMode();

    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const cardBg = isDark ? '#1e293b' : '#f8fafc';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#1e293b' : '#e2e8f0';

    const pillars = [
        { icon: <Target size={22} />, title: 'Accuracy over inflation', desc: 'Conservative, evidence-backed calculations. No exaggerated apportionments or speculative inclusions.' },
        { icon: <FileSearch size={22} />, title: 'Documentation over assumptions', desc: 'Clear technological baselines and full AIF transparency — every project properly evidenced.' },
        { icon: <ShieldCheck size={22} />, title: 'Sustainable tax strategy', desc: 'Structured to reduce enquiry triggers, not increase them. Only genuine advancement included.' },
    ];

    const metrics = [
        { icon: <BarChart3 size={20} />, value: '£2.3M+', label: 'Tax Relief Secured' },
        { icon: <Users size={20} />, value: '47+', label: 'Client Engagements' },
        { icon: <Lightbulb size={20} />, value: '98%', label: 'Enquiry-Free Claims' },
        { icon: <ShieldCheck size={20} />, value: '100%', label: 'Compliance-First' },
    ];

    return (
        <section style={{ background: bg, padding: '96px 0', borderTop: `1px solid ${border}` }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px', alignItems: 'center' }}>

                    {/* Left Column */}
                    <div>
                        <span style={{ display: 'inline-block', padding: '6px 16px', background: 'rgba(10,25,47,0.07)', color: NAVY, borderRadius: '30px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px', border: `1px solid rgba(10,25,47,0.12)`, ...(isDark && { background: 'rgba(212,175,55,0.1)', color: GOLD, borderColor: 'rgba(212,175,55,0.2)' }) }}>
                            Why Digitax?
                        </span>
                        <h2 style={{ color: textPrimary, fontSize: 'clamp(1.875rem, 3.5vw, 2.75rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '20px', letterSpacing: '-0.025em' }}>
                            Designed to Withstand Enquiry.
                        </h2>
                        <p style={{ color: textSecondary, fontSize: '1.0625rem', lineHeight: 1.8, marginBottom: '40px' }}>
                            Unlike volume-based claim firms, we take a compliance-first approach. Every claim is evidence-backed, technically structured, and aligned strictly with current HMRC guidance.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {pillars.map((item, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                                    style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(212,175,55,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, flexShrink: 0, border: '1px solid rgba(212,175,55,0.2)' }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ color: textPrimary, fontWeight: 700, fontSize: '1.0625rem', margin: '0 0 6px' }}>{item.title}</h4>
                                        <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column — the compliance card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }} viewport={{ once: true }}>

                        {/* Navy card */}
                        <div style={{
                            background: 'linear-gradient(145deg, #0A192F 0%, #112240 100%)',
                            borderRadius: '24px', padding: '40px',
                            position: 'relative', overflow: 'hidden',
                            boxShadow: '0 25px 60px rgba(10,25,47,0.3)',
                        }}>
                            {/* Decorative circles */}
                            <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '160px', height: '160px', border: '30px solid rgba(212,175,55,0.08)', borderRadius: '50%' }} />
                            <div style={{ position: 'absolute', bottom: '-60px', left: '-40px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />

                            <ShieldCheck size={40} color={GOLD} style={{ marginBottom: '20px' }} />
                            <h3 style={{ color: 'white', fontSize: '1.625rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.3 }}>
                                We do not submit speculative claims.
                            </h3>
                            <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.8, marginBottom: '28px' }}>
                                Our objective is not simply to secure relief — it is to secure it properly. We will decline engagements where statutory criteria are not met, protecting your business from future HMRC compliance checks.
                            </p>
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
                                <p style={{ color: 'white', fontWeight: 700, fontSize: '1rem', margin: '0 0 8px' }}>Specialist Focus. Senior-Led Delivery.</p>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {['Technical depth', 'Financial discipline', 'Regulatory awareness'].map(tag => (
                                        <span key={tag} style={{ padding: '4px 12px', background: 'rgba(212,175,55,0.12)', color: GOLD, borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, border: '1px solid rgba(212,175,55,0.2)' }}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Stats grid below card */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
                            {metrics.map((m, i) => (
                                <div key={i} style={{ background: cardBg, borderRadius: '14px', padding: '20px', border: `1px solid ${border}`, textAlign: 'center' }}>
                                    <div style={{ color: GOLD, display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>{m.icon}</div>
                                    <div style={{ color: textPrimary, fontSize: '1.5rem', fontWeight: 900, lineHeight: 1 }}>{m.value}</div>
                                    <div style={{ color: textSecondary, fontSize: '0.75rem', fontWeight: 600, marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyDigitax;
