import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Building2, TrendingUp, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page1-bg.jpg';

const Hero = () => {
    const { isDark } = useDarkMode();

    // const stats = [
    //     { icon: <TrendingUp size={20} />, value: '£2.3M+', label: 'Relief Secured' },
    //     { icon: <Building2 size={20} />, value: '47+', label: 'Clients Served' },
    //     { icon: <ShieldCheck size={20} />, value: '98%', label: 'Claims Without Enquiry' },
    // ];

    return (
        <section style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: 'calc(100vh - 100px)',
            display: 'flex',
            alignItems: 'center',
            background: isDark
                ? 'linear-gradient(135deg, #050d1a 0%, #0A192F 50%, #071220 100%)'
                : 'linear-gradient(135deg, #0A192F 0%, #112240 60%, #0a2a4a 100%)',
        }}>
            {/* Background Image Tag (User to add src) */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <img
                    src={bgImage}
                    alt=""
                    className="hero-bg-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }}
                />
            </div>

            {/* Background decorative elements */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                {/* Grid pattern */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }} />
                {/* Glowing orbs */}
                <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '50%', height: '70%', background: 'radial-gradient(ellipse, rgba(212,175,55,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '60%', height: '80%', background: 'radial-gradient(ellipse, rgba(147,197,253,0.05) 0%, transparent 70%)', borderRadius: '50%' }} />
                {/* Floating shapes */}
                <motion.div animate={{ y: [0, -18, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ position: 'absolute', top: '15%', right: '12%', width: '80px', height: '80px', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '16px', transform: 'rotate(25deg)' }} />
                <motion.div animate={{ y: [0, 14, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    style={{ position: 'absolute', bottom: '25%', right: '8%', width: '48px', height: '48px', background: 'rgba(212,175,55,0.08)', borderRadius: '10px', transform: 'rotate(15deg)' }} />
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    style={{ position: 'absolute', top: '40%', left: '6%', width: '60px', height: '60px', border: '1px solid rgba(147,197,253,0.15)', borderRadius: '50%' }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 24px', width: '100%', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>

                    {/* Badge */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '8px 18px',
                            background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)',
                            borderRadius: '40px', color: '#D4AF37',
                            fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
                            marginBottom: '28px',
                        }}>
                            <span style={{ width: '6px', height: '6px', background: '#D4AF37', borderRadius: '50%', boxShadow: '0 0 8px #D4AF37' }} />
                            UK R&D Tax Credit Specialists
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                        style={{ color: 'white', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1.08, marginBottom: '24px', letterSpacing: '-0.03em' }}>
                        Robust. Compliant.{' '}
                        <span style={{ color: '#D4AF37', display: 'inline-block' }}>
                            HMRC-Aligned
                        </span>{' '}
                        R&D Claims.
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ color: '#94a3b8', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', lineHeight: 1.8, marginBottom: '40px', maxWidth: '620px', marginLeft: 'auto', marginRight: 'auto' }}>
                        We prepare structured, evidence-based R&D tax credit claims designed to withstand HMRC scrutiny — for innovative UK businesses that build, engineer, and discover.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center', marginBottom: '48px' }}>
                        <Link to="/eligibility-checker" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '16px 32px', background: '#D4AF37', color: '#0A192F',
                            fontWeight: 800, fontSize: '1rem', borderRadius: '10px',
                            textDecoration: 'none', transition: 'all 0.2s',
                            boxShadow: '0 8px 24px rgba(212,175,55,0.3)',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(212,175,55,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(212,175,55,0.3)'; }}>
                            Check Eligibility <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '16px 32px', background: 'transparent',
                            color: 'white', fontWeight: 700, fontSize: '1rem', borderRadius: '10px',
                            border: '1.5px solid rgba(255,255,255,0.25)', textDecoration: 'none', transition: 'all 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; }}>
                            Speak to a Specialist
                        </Link>
                    </motion.div>

                    {/* Trust checkmarks */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
                        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 28px' }}>
                        {['Technical & Financial Experts', 'Full AIF & CT600L Support', 'Enquiry Defence Included'].map(item => (
                            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(148,163,184,0.9)', fontSize: '0.875rem', fontWeight: 500 }}>
                                <CheckCircle size={15} color="#D4AF37" />
                                {item}
                            </div>
                        ))}
                    </motion.div>

                    {/* Stats bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}
                        style={{
                            marginTop: '56px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '1px', background: 'rgba(255,255,255,0.08)', borderRadius: '16px',
                            overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)',
                        }}>
                        {/* {stats.map((stat, i) => (
                            <div key={i} style={{ padding: '24px 16px', textAlign: 'center', background: 'rgba(255,255,255,0.03)' }}>
                                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: '#D4AF37' }}>{stat.icon}</div>
                                <div style={{ color: 'white', fontSize: '1.75rem', fontWeight: 900, lineHeight: 1 }}>{stat.value}</div>
                                <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 600, marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{stat.label}</div>
                            </div>
                        ))} */}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
