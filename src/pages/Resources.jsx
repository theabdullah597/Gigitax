import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, HelpCircle, ArrowRight, Download, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import bgImage from '../assets/images/page1-bg.jpg';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const resourceCards = [
    {
        title: 'HMRC Compliance Guide',
        desc: 'A comprehensive overview of the April 2024 R&D tax relief changes, including the new Merged Scheme and AIF requirements.',
        icon: <FileText size={28} />,
        tag: 'PDF Guide',
        link: '/rd-tax-credits'
    },
    {
        title: 'Eligibility Checklist',
        desc: 'A quick-start framework for identifying qualifying technical activities across software, engineering, and manufacturing.',
        icon: <BookOpen size={28} />,
        tag: 'Framework',
        link: '/eligibility-checker'
    },
    {
        title: 'Technical Narrative Tips',
        desc: 'Learn how to structure your R&D stories to meet the "Competent Professional" standard required by HMRC inspectors.',
        icon: <MessageSquare size={28} />,
        tag: 'Best Practices',
        link: '/our-process'
    },
];

const Resources = () => {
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
                    <div style={{ position: 'absolute', top: '15%', right: '5%', width: '350px', height: '350px', background: GOLD, borderRadius: '50%', filter: 'blur(100px)' }} />
                </div>

                <motion.div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }} initial="hidden" animate="visible" variants={stagger}>
                    <motion.span variants={fadeUp} style={{
                        display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)',
                        border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px',
                        color: GOLD, fontSize: '0.75rem', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px'
                    }}>
                        Knowledge Centre
                    </motion.span>
                    <motion.h1 variants={fadeUp} style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
                        Insights & Resources
                    </motion.h1>
                    <motion.p variants={fadeUp} style={{ color: '#94a3b8', fontSize: '1.25rem', lineHeight: 1.8, maxWidth: '750px', margin: '0 auto' }}>
                        Empowering UK innovators with the knowledge to navigate R&D tax relief legislation and build defensible claims.
                    </motion.p>
                </motion.div>
            </section>

            {/* Featured Guides */}
            <section style={{ padding: '96px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                        <h2 style={{ color: textPrimary, fontSize: '2.5rem', fontWeight: 900, marginBottom: '16px' }}>Compliance Guides</h2>
                        <p style={{ color: textSecondary, fontSize: '1.125rem' }}>Strategic downloads and deep-dives into R&D legislation.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
                        {resourceCards.map((card, i) => (
                            <motion.div
                                key={i}
                                style={{
                                    background: cardBg, borderRadius: '24px', border: `1px solid ${border}`,
                                    padding: '40px', display: 'flex', flexDirection: 'column',
                                    transition: 'all 0.3s ease', position: 'relative'
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -6, borderColor: GOLD, boxShadow: `0 15px 35px ${isDark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.05)'}` }}
                            >
                                <div style={{
                                    display: 'inline-block', padding: '4px 12px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.05)',
                                    color: GOLD, borderRadius: '20px', fontSize: '0.7rem', fontWeight: 800,
                                    textTransform: 'uppercase', marginBottom: '20px', width: 'fit-content'
                                }}>
                                    {card.tag}
                                </div>
                                <div style={{ color: GOLD, marginBottom: '20px' }}>{card.icon}</div>
                                <h3 style={{ color: textPrimary, fontSize: '1.25rem', fontWeight: 800, marginBottom: '16px' }}>{card.title}</h3>
                                <p style={{ color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '32px', flex: 1 }}>{card.desc}</p>

                                <Link to={card.link} style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    color: isDark ? GOLD : NAVY, fontWeight: 700,
                                    fontSize: '0.875rem', textDecoration: 'none'
                                }}>
                                    Read Insights <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Glossary / FAQ Section */}
            <div style={{ background: sectBg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
                <FAQAccordion />
            </div>

            {/* Additional Contact CTA */}
            <section style={{ padding: '96px 0' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, margin: '0 auto 32px' }}>
                        <HelpCircle size={32} />
                    </div>
                    <h2 style={{ color: textPrimary, fontSize: '2.25rem', fontWeight: 900, marginBottom: '24px' }}>Still Have Questions?</h2>
                    <p style={{ color: textSecondary, fontSize: '1.125rem', lineHeight: 1.8, marginBottom: '40px' }}>
                        R&D legislation is complex and nuanced. If you're unsure about a specific project or cost category, our technical team is available for a complementary scoping call.
                    </p>
                    <Link to="/contact" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '10px',
                        padding: '16px 40px', background: GOLD, color: NAVY,
                        fontWeight: 800, fontSize: '1.0625rem', borderRadius: '12px',
                        textDecoration: 'none', boxShadow: `0 10px 30px ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(212,175,55,0.4)'}`
                    }}>
                        Book a Technical Call <ArrowRight size={20} />
                    </Link>
                </div>
            </section>

            <CTASection />
        </div>
    );
};

export default Resources;
