import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, FileSignature, Users, Award, Target, CheckCircle2 } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page2.jpg';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const values = [
    { icon: <Scale size={28} />, title: 'Maximise Legitimate Relief', desc: 'Every qualifying penny is identified through rigorous cost attribution — without overstating or including non-qualifying activities.' },
    { icon: <ShieldCheck size={28} />, title: 'Protect Client Compliance', desc: 'We act as a shield, ensuring your claim methodology strictly aligns with HMRC guidance. We will not submit a claim we cannot defend.' },
    { icon: <FileSignature size={28} />, title: 'Structured Documentation', desc: 'We produce meticulous technical narratives grounded in client evidence — never generic templates or speculative assertions.' },
    { icon: <Users size={28} />, title: 'Sector-Specialist Teams', desc: 'Your claim is handled by professionals who understand your industry\'s technical language and can write with genuine authority.' },
    { icon: <Award size={28} />, title: 'Quality Over Volume', desc: 'We intentionally limit the number of clients we take on to ensure quality of work. We are not a volume provider.' },
    { icon: <Target size={28} />, title: 'Alignment of Interests', desc: 'Our engagement models align our commercial incentives with yours — ensuring we are always motivated to find every pound of qualifying relief.' },
];

const About = () => {
    const { isDark } = useDarkMode();
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isMobile = windowWidth < 768;

    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const sectBg = isDark ? '#0f172a' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <div style={{ background: bg }}>
            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0A192F 0%, #112240 100%)', paddingTop: isMobile ? '100px' : '120px', paddingBottom: isMobile ? '60px' : '100px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img src={bgImage} alt="" className="hero-bg-img" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
                </div>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', top: '15%', left: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, #D4AF37 0%, transparent 60%)', borderRadius: '50%' }} />
                </div>

                <motion.div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)',
                        border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px',
                        color: GOLD, fontSize: '0.75rem', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px'
                    }}>
                        Our Mission
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Integrity in Innovation
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '750px', margin: '0 auto' }}>
                        Digitax R&D Consultants is a UK-based advisory firm specialising exclusively in R&D tax relief. We combine financial expertise with deep technical analysis.
                    </motion.p>
                </motion.div>
            </section>

            {/* Mission Statement */}
            <section style={{ padding: isMobile ? '64px 0' : '96px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(350px, 1fr))', gap: isMobile ? '40px' : '64px', alignItems: 'center' }}>
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
                            <span style={{ color: GOLD, fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Who We Are</span>
                            <h2 style={{ color: textPrimary, fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 900, marginTop: '12px', marginBottom: '24px' }}>R&D Tax Advisory, Done Properly.</h2>
                            <p style={{ color: textSecondary, fontSize: '1.0625rem', lineHeight: 1.8, marginBottom: '20px' }}>
                                The R&D tax credit market has seen significantly heightened HMRC scrutiny recently. Claims relying on generic narratives or AI-boilerplate are being correctly rejected.
                            </p>
                            <p style={{ color: textSecondary, fontSize: '1.0625rem', lineHeight: 1.8 }}>
                                Digitax was founded on one principle: that the only way to deliver value is through honesty. We identify and document genuine R&D, prepare technically sound narratives, and produce computations that are both maximised and defensible.
                            </p>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
                            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                                {[
                                    { value: '47+', label: 'Clients Served' },
                                    { value: '£2.8M+', label: 'Relief Secured' },
                                    { value: '99%', label: 'Enquiry-Free Rates' },
                                    { value: '100%', label: 'Compliance-First' },
                                ].map((stat, i) => (
                                    <div key={i} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '20px', padding: '32px', textAlign: 'center' }}>
                                        <div style={{ fontSize: '2.25rem', fontWeight: 900, color: GOLD, marginBottom: '4px' }}>{stat.value}</div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section style={{ background: sectBg, padding: '96px 0', borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}`, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', height: '100%', backgroundImage: 'linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px)', backgroundSize: '100% 40px' }} />
                </div>

                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                    <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                        <h2 style={{ color: textPrimary, fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 900 }}>What We Stand For</h2>
                    </div>
                    <motion.div
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '32px' }}
                        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
                    >
                        {values.map((v, i) => (
                            <motion.div key={i} variants={fadeUp} style={{ background: cardBg, borderRadius: '20px', border: `1px solid ${border}`, padding: '40px', transition: 'all 0.3s' }}
                                whileHover={{ y: -5, borderColor: GOLD }}>
                                <div style={{ color: GOLD, marginBottom: '24px' }}>{v.icon}</div>
                                <h3 style={{ color: textPrimary, fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px' }}>{v.title}</h3>
                                <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.7 }}>{v.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Compliance commitment banner */}
            <section style={{ padding: '96px 0' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
                    <motion.div
                        style={{
                            background: 'linear-gradient(145deg, #0A192F, #112240)',
                            borderRadius: '32px', overflow: 'hidden', padding: isMobile ? '40px 24px' : '64px', textAlign: 'center',
                            position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
                        }}
                        initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} viewport={{ once: true }}
                    >
                        <ShieldCheck size={48} color={GOLD} style={{ marginBottom: '24px' }} />
                        <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 900, marginBottom: '20px' }}>Our Compliance Commitment</h2>
                        <p style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.9, maxWidth: '650px', margin: '0 auto 40px' }}>
                            Digitax R&D Consultants prepares claims strictly in accordance with current HMRC guidance. We do not operate on volume, we do not use generic templates, and we do not submit claims we cannot defend.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                            {['Governance', 'Integrity', 'Clarity', 'HMRC Alignment'].map(label => (
                                <span key={label} style={{ padding: '8px 20px', background: 'rgba(212,175,55,0.1)', color: GOLD, borderRadius: '30px', fontSize: '0.875rem', fontWeight: 700, border: '1px solid rgba(212,175,55,0.2)' }}>
                                    {label}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default About;
