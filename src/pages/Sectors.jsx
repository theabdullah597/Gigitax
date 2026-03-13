import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Cpu, Zap, Building2, Leaf, Microscope, UtensilsCrossed,
    CheckCircle2, ArrowRight, ShieldCheck, Microscope as PharmaIcon
} from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page5.jpg';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

const sectors = [
    {
        icon: <Cpu size={32} />, title: 'Software & AI',
        desc: 'We distinguish genuine computer science advancement from routine feature development - a critical skill given HMRC\'s heightened scrutiny of software claims.',
        qualifies: ['Novel algorithm development', 'Machine learning model optimisation', 'Complex integration overcoming technical limits', 'Developing new APIs under uncertainty']
    },
    {
        icon: <Zap size={32} />, title: 'Engineering & Manufacturing',
        desc: 'Precision engineering often contains significant hidden R&D. We identify and document your qualifying activities within your existing project workflow.',
        qualifies: ['New material or alloy development', 'Bespoke tooling reducing tolerances', 'Iterative prototyping resolving uncertainty', 'Environmental performance optimisation']
    },
    {
        icon: <Building2 size={32} />, title: 'Construction & Civil',
        desc: 'Construction R&D is real but often dismissed. We capture it — from new structural techniques to innovative materials that overcome technical limitations.',
        qualifies: ['Novel foundation solutions', 'Bespoke structural engineering', 'New methods to meet sustainability targets', 'Custom design under technical uncertainty']
    },
    {
        icon: <Leaf size={32} />, title: 'Energy & Cleantech',
        desc: 'Renewable energy and cleantech firms are among the highest qualifying sectors. We understand technical challenges specific to this space.',
        qualifies: ['Grid integration projects', 'Battery storage optimisation', 'Novel generation equipment', 'Carbon capture and sequestration R&D']
    },
    {
        icon: <PharmaIcon size={32} />, title: 'Pharma & Life Sciences',
        desc: 'Clinical development, formulation, and bioprocess optimisation all carry significant R&D costs. We work alongside your technical teams to identify qualifying activities.',
        qualifies: ['Drug formulation and delivery R&D', 'Clinical trial innovation', 'Bioprocess scale-up challenges', 'Diagnostic technology development']
    },
    {
        icon: <UtensilsCrossed size={32} />, title: 'Food & Beverage',
        desc: 'NPD activities in your food or beverage business may qualify — if the technical challenge is genuine. We assess and document qualifying projects carefully.',
        qualifies: ['Novel ingredient processing techniques', 'Extended shelf-life formulation R&D', 'Texture and taste profile challenges', 'Scalable production process development']
    },
];

const Sectors = () => {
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
                {/* mesh gradient pattern */}
                <div style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: GOLD, borderRadius: '50%', filter: 'blur(100px)' }} />
                    <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '400px', height: '400px', background: '#3b82f6', borderRadius: '50%', filter: 'blur(120px)' }} />
                </div>

                <motion.div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)',
                        border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px',
                        color: GOLD, fontSize: '0.75rem', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px'
                    }}>
                        Industries & Expertise
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Deep Cross-Sector Expertise
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.8, maxWidth: '700px', margin: '0 auto' }}>
                        Our team includes PhD-level scientists, chartered engineers, and tax professionals who understand the technical complexities of your specific industry.
                    </motion.p>
                </motion.div>
            </section>

            {/* Sectors Grid */}
            <section style={{ padding: '96px 0', position: 'relative' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                    <motion.div
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '32px' }}
                        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
                    >
                        {sectors.map((sector, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                style={{
                                    background: cardBg, borderRadius: '24px', border: `1px solid ${border}`,
                                    padding: '40px', display: 'flex', flexDirection: 'column',
                                    transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden'
                                }}
                                whileHover={{ y: -8, borderColor: GOLD, boxShadow: `0 20px 40px ${isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.06)'}` }}
                            >
                                {/* Background accent */}
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: isDark ? 'rgba(212,175,55,0.03)' : 'rgba(212,175,55,0.05)', borderRadius: '50%', zIndex: 0 }} />

                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <div style={{
                                        width: '64px', height: '64px', borderRadius: '16px',
                                        background: isDark ? 'rgba(212,175,55,0.08)' : 'rgba(10,25,47,0.04)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: GOLD, marginBottom: '28px',
                                        border: `1px solid ${isDark ? 'rgba(212,175,55,0.12)' : 'rgba(10,25,47,0.06)'}`
                                    }}>
                                        {sector.icon}
                                    </div>
                                    <h3 style={{ color: textPrimary, fontSize: '1.5rem', fontWeight: 850, marginBottom: '16px' }}>{sector.title}</h3>
                                    <p style={{ color: textSecondary, fontSize: '1rem', lineHeight: 1.7, marginBottom: '32px' }}>{sector.desc}</p>

                                    <div style={{ marginBottom: '16px' }}>
                                        <p style={{ fontSize: '0.75rem', fontWeight: 800, color: GOLD, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ width: '12px', height: '1.5px', background: GOLD }} />
                                            Qualifying Activities
                                        </p>
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                            {sector.qualifies.map((q, j) => (
                                                <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.9375rem', color: textPrimary, fontWeight: 500 }}>
                                                    <CheckCircle2 size={16} style={{ color: GOLD, flexShrink: 0, marginTop: '2px' }} />
                                                    {q}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div style={{ marginTop: '32px', pt: '24px', borderTop: `1px solid ${border}` }}>
                                        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: isDark ? GOLD : NAVY, fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none' }}>
                                            Discuss {sector.title} <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Other industries CTA */}
            <section style={{ background: sectBg, padding: '100px 0', borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                        <span style={{
                            display: 'inline-block', padding: '6px 16px',
                            background: isDark ? 'rgba(59,130,246,0.1)' : 'rgba(10,25,47,0.05)',
                            color: isDark ? '#60a5fa' : NAVY, borderRadius: '30px',
                            fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em',
                            textTransform: 'uppercase', marginBottom: '16px'
                        }}>
                            All Sectors Welcome
                        </span>
                        <h2 style={{ color: textPrimary, fontSize: '2.5rem', fontWeight: 900, marginBottom: '20px' }}>Beyond the Specialist List</h2>
                        <p style={{ color: textSecondary, fontSize: '1.125rem', lineHeight: 1.8, marginBottom: '40px' }}>
                            R&D is not limited to these categories. If your company solves technical problems under genuine uncertainty, you likely qualify. Every industry has its innovators.
                        </p>
                        <Link to="/eligibility-checker" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            padding: '16px 40px', background: GOLD, color: NAVY,
                            fontWeight: 800, fontSize: '1.0625rem', borderRadius: '12px',
                            textDecoration: 'none', boxShadow: `0 10px 30px ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(212,175,55,0.3)'}`
                        }}>
                            Check Eligibility <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default Sectors;
