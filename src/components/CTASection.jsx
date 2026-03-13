import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const CTASection = () => {
    const { isDark } = useDarkMode();

    return (
        <section style={{ background: isDark ? '#050d1a' : NAVY, padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
            {/* Background arcs */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', bottom: '-30%', left: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(147,197,253,0.04) 0%, transparent 70%)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
                <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>

                    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                        style={{ width: '72px', height: '72px', borderRadius: '20px', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
                        <ShieldCheck size={36} color={GOLD} />
                    </motion.div>

                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
                        style={{ color: 'white', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '18px', letterSpacing: '-0.025em' }}>
                        Don't Leave Innovation Unclaimed
                    </motion.h2>

                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
                        style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.8, marginBottom: '40px' }}>
                        Start with a free eligibility review. If your organisation is undertaking genuine scientific or technological advancement, we welcome a structured discussion.
                    </motion.p>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center', marginBottom: '28px' }}>
                        <Link to="/eligibility-checker" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '16px 32px', background: GOLD, color: NAVY,
                            fontWeight: 800, fontSize: '1rem', borderRadius: '10px',
                            textDecoration: 'none', transition: 'all 0.2s',
                            boxShadow: '0 8px 24px rgba(212,175,55,0.25)',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(212,175,55,0.35)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(212,175,55,0.25)'; }}>
                            Check Eligibility Now <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '16px 32px', background: 'transparent', color: 'white',
                            fontWeight: 700, fontSize: '1rem', borderRadius: '10px',
                            border: '1.5px solid rgba(255,255,255,0.2)', textDecoration: 'none', transition: 'all 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}>
                            Book a Free Consultation
                        </Link>
                    </motion.div>

                    <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 }}
                        style={{ color: '#334155', fontSize: '0.875rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', margin: 0 }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: GOLD }} />
                        No obligation. No upfront commitment.
                    </motion.p>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
