import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const faqs = [
    {
        question: "Does submitting an R&D claim increase enquiry risk?",
        answer: "A well-prepared, proportionate claim aligned with legislation should not increase regulatory exposure. Claims lacking documentation or relying on speculative cost allocation are more likely to attract review. We mitigate risk by ensuring every claim is defensible from day one."
    },
    {
        question: "How long does the claiming process take?",
        answer: "Typically between 4–8 weeks from initial scoping to submission. This depends on the complexity of your technical activities and the availability of your technical team for interviews. We handle the heavy lifting of narrative drafting and cost computation."
    },
    {
        question: "Can previously submitted / historical claims be reviewed?",
        answer: "Yes. We offer independent review and risk assessment services for historical claims. If we identify missed opportunities or compliance gaps, we can help you amend your filings within the statutory time limits (usually 2 years from the end of the accounting period)."
    },
    {
        question: "Can loss-making companies still receive tax relief?",
        answer: "Absolutely. Under the SME scheme (and the new merged scheme), loss-making companies can surrender their R&D losses for a payable cash credit. This provides an essential cash injection for pre-revenue or scaling innovators."
    },
    {
        question: "Do we need a full technical report for every claim?",
        answer: "HMRC now mandates the submission of an Additional Information Form (AIF) for all claims. We produce structured, professional technical narratives that satisfy these requirements, detailing the project's technical baselines, advances, and uncertainties."
    }
];

const FAQAccordion = () => {
    const { isDark } = useDarkMode();
    const [activeIndex, setActiveIndex] = useState(0);

    const bg = isDark ? '#0f172a' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';

    return (
        <section style={{ background: bg, padding: '96px 0' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>

                <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                    <span style={{
                        display: 'inline-block', padding: '6px 16px',
                        background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.07)',
                        color: isDark ? GOLD : NAVY, borderRadius: '30px',
                        fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em',
                        textTransform: 'uppercase', marginBottom: '16px',
                        border: `1px solid ${isDark ? 'rgba(212,175,55,0.2)' : 'rgba(10,25,47,0.12)'}`
                    }}>
                        Support & Clarity
                    </span>
                    <h2 style={{ color: textPrimary, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 900, marginBottom: '14px', letterSpacing: '-0.025em' }}>Frequently Asked Questions</h2>
                    <p style={{ color: textSecondary, fontSize: '1.0625rem', lineHeight: 1.8 }}>
                        Clear answers to core questions regarding R&D tax credit eligibility, timelines, and HMRC compliance.
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {faqs.map((faq, index) => {
                        const isActive = activeIndex === index;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                style={{
                                    background: cardBg, borderRadius: '16px', border: `1px solid ${isActive ? GOLD : border}`,
                                    overflow: 'hidden', transition: 'all 0.3s ease'
                                }}
                            >
                                <button
                                    style={{
                                        width: '100%', padding: '24px', display: 'flex', alignItems: 'center',
                                        justifyContent: 'space-between', background: 'transparent', border: 'none',
                                        cursor: 'pointer', textAlign: 'left', outline: 'none'
                                    }}
                                    onClick={() => setActiveIndex(isActive ? null : index)}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <div style={{ color: isActive ? GOLD : (isDark ? '#475569' : '#cbd5e1'), flexShrink: 0 }}>
                                            <HelpCircle size={20} />
                                        </div>
                                        <span style={{
                                            fontSize: '1.0625rem', fontWeight: 700,
                                            color: isActive ? (isDark ? '#ffffff' : NAVY) : textPrimary,
                                            transition: 'color 0.2s'
                                        }}>
                                            {faq.question}
                                        </span>
                                    </div>
                                    <div style={{
                                        color: isActive ? GOLD : textSecondary,
                                        transform: isActive ? 'rotate(180deg)' : 'rotate(0)',
                                        transition: 'transform 0.3s'
                                    }}>
                                        <ChevronDown size={20} />
                                    </div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isActive && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div style={{ padding: '0 24px 24px 60px', color: textSecondary, fontSize: '0.9375rem', lineHeight: 1.8 }}>
                                                <div style={{ height: '1px', background: border, marginBottom: '20px' }} />
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQAccordion;
