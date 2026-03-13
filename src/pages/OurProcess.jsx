import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Calculator, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page3.jpg';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const steps = [
    { number: '01', icon: <Search size={24} />, title: 'Discovery & Scoping', desc: 'We conduct a structured technical discovery call to understand your projects, teams, and innovations. We identify every eligible cost category — and flag any grey areas upfront.', bullets: ['Free, no-obligation scoping call', 'Technology-agnostic questionnaire', 'Uncover costs often missed by others'] },
    { number: '02', icon: <FileText size={24} />, title: 'Technical Analysis', desc: 'Our technical consultants analyse your projects against current HMRC definitions. We produce a defensible technical narrative that meets AIF requirements.', bullets: ['Industry-specialist assignation', 'Competent professional standard', 'AIF-compliant narrative writing'] },
    { number: '03', icon: <Calculator size={24} />, title: 'Financial Computation', desc: 'Our chartered tax advisers calculate the maximum legitimate credit, applying precise cost apportionment across all qualifying categories and accounting periods.', bullets: ['Full cost attribution model', 'Multiple accounting periods available', 'Apportionment rationale documented'] },
    { number: '04', icon: <ShieldCheck size={24} />, title: 'Compliance Review', desc: "All claims undergo an internal compliance review against the legislation and HMRC's published guidelines. We will not submit a claim we cannot defend.", bullets: ['Internal HMRC alignment check', 'Risk flagging and mitigation', 'Enquiry-ready documentation pack'] },
    { number: '05', icon: <Send size={24} />, title: 'Submission & Aftercare', desc: 'We prepare the CT600L and Additional Information Form, liaising with your accountant or directly with HMRC during processing. Post-submission support is included.', bullets: ['CT600L and AIF preparation', 'Accountant liaison or agent support', 'Post-submission HMRC correspondence'] },
];

const OurProcess = () => {
    const { isDark } = useDarkMode();
    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const sectBg = isDark ? '#0f172a' : '#f8fafc';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#1e293b' : '#e2e8f0';
    const cardBg = isDark ? '#1e293b' : '#ffffff';

    return (
        <div style={{ background: bg }}>
            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0A192F 0%, #112240 100%)', paddingTop: '120px', paddingBottom: '80px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img src={bgImage} alt="" className="hero-bg-img" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
                </div>
                <motion.div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{ display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px', color: GOLD, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
                        How We Work
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Our 5-Phase Methodology
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.8 }}>
                        Every Digitax engagement follows a structured, repeatable process designed to maximise your legitimate claim while producing documentation strong enough to withstand any HMRC enquiry.
                    </motion.p>
                </motion.div>
            </section>

            {/* Steps */}
            <section style={{ background: bg, padding: '96px 0' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ position: 'relative' }}>
                        {/* Vertical connector on md+ */}
                        <div style={{ position: 'absolute', left: '27px', top: '56px', bottom: '0', width: '2px', background: `linear-gradient(to bottom, ${NAVY}, rgba(212,175,55,0.3))`, opacity: 0.3 }} className="hidden md:block" />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                            {steps.map((step, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: i * 0.05 }} viewport={{ once: true }}
                                    style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>

                                    {/* Icon bubble */}
                                    <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: NAVY, color: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 0 4px rgba(10,25,47,0.08)', zIndex: 2, position: 'relative' }}>
                                        {step.icon}
                                    </div>

                                    {/* Content */}
                                    <div style={{ background: cardBg, borderRadius: '18px', border: `1px solid ${border}`, padding: '28px', flex: 1, transition: 'box-shadow 0.3s' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                                            <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#94a3b8', letterSpacing: '0.12em' }}>{step.number}</span>
                                            <h3 style={{ color: textPrimary, fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>{step.title}</h3>
                                        </div>
                                        <p style={{ color: textSecondary, lineHeight: 1.8, marginBottom: '16px', fontSize: '0.9375rem' }}>{step.desc}</p>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                            {step.bullets.map((b, j) => (
                                                <span key={j} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 12px', background: isDark ? 'rgba(212,175,55,0.08)' : '#f1f5f9', color: isDark ? GOLD : NAVY, borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
                                                    <CheckCircle2 size={11} color={GOLD} /> {b}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Compliance-First Philosophy — FIXED */}
            <section style={{ background: sectBg, padding: '80px 0' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }} viewport={{ once: true }}
                        style={{
                            background: 'linear-gradient(145deg, #0A192F, #112240)',
                            borderRadius: '28px', overflow: 'hidden',
                            boxShadow: '0 25px 60px rgba(10,25,47,0.25)',
                            position: 'relative',
                        }}>
                        {/* Decorative */}
                        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', border: '40px solid rgba(212,175,55,0.06)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', bottom: '-60px', left: '-30px', width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)', borderRadius: '50%' }} />

                        <div style={{ padding: '60px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
                            <div style={{ width: '72px', height: '72px', borderRadius: '20px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                                <ShieldCheck size={36} color={GOLD} />
                            </div>
                            <h2 style={{ color: 'white', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900, marginBottom: '16px' }}>Compliance-First Philosophy</h2>
                            <p style={{ color: '#94a3b8', fontSize: '1.0625rem', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto 32px' }}>
                                We do not operate on volume. Every claim is reviewed by both a technical specialist and a tax professional before submission. We act as a shield, not a rubber stamp.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginBottom: '32px' }}>
                                {['Governance', 'Integrity', 'Clarity'].map(tag => (
                                    <span key={tag} style={{ padding: '6px 18px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', color: GOLD, borderRadius: '20px', fontSize: '0.875rem', fontWeight: 700 }}>{tag}</span>
                                ))}
                            </div>
                            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: GOLD, color: NAVY, fontWeight: 800, fontSize: '1rem', borderRadius: '10px', textDecoration: 'none', transition: 'all 0.2s' }}
                                onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                                Book a Free Scoping Call
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default OurProcess;
