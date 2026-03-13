import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import emailjs from '@emailjs/browser';
import bgImage from '../assets/images/page3.jpg';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

// =============================================
// EMAILJS CONFIGURATION
// =============================================
const EMAILJS_SERVICE_ID = 'service_3zt03la';
const EMAILJS_TEMPLATE_ID = 'template_50ohjmn';
const EMAILJS_PUBLIC_KEY = "L-8y3cior6GIfXzAg";
// =============================================

const fadeX = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    exit: { opacity: 0, x: -30, transition: { duration: 0.25 } }
};

const EligibilityChecker = () => {
    const { isDark } = useDarkMode();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ companyName: '', sector: '', employees: '', developmentContext: '', staffCosts: '', subcontractors: 'no', firstName: '', lastName: '', from_email: '', phone: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const bg = isDark ? '#0a0f1e' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';
    const inputBg = isDark ? '#0f172a' : '#ffffff';

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const nextStep = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setStep(s => s + 1); };
    const prevStep = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setStep(s => s - 1); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name: `${formData.firstName} ${formData.lastName}`,
                    from_email: formData.from_email,
                    company: formData.companyName,
                    phone: formData.phone,
                    sector: formData.sector,
                    employees: formData.employees,
                    development_context: formData.developmentContext,
                    staff_costs: formData.staffCosts,
                    subcontractors: formData.subcontractors,
                    reply_to: formData.from_email,
                },
                EMAILJS_PUBLIC_KEY
            );
            setIsSubmitted(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
            console.error('EmailJS error:', err);
            setError('There was an error submitting your assessment. Please try again or contact us directly.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '12px 16px', fontSize: '0.9375rem', borderRadius: '10px',
        border: `1px solid ${border}`, background: inputBg, color: textPrimary,
        outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
    };
    const labelStyle = { display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: textSecondary, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' };
    const progressPct = (step / 3) * 100;
    const stepLabels = ['Company Details', 'Technical Scoping', 'Your Details'];

    return (
        <div style={{ minHeight: 'calc(100vh - 100px)', background: 'linear-gradient(135deg, #0A192F 0%, #112240 40%, #071220 100%)', paddingBottom: '80px', position: 'relative' }}>
            {/* Hero Background Image Tag (User to add src) */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <img src={bgImage} alt="" className="hero-bg-img" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
            </div>
            {/* Hero header */}
            <div style={{ padding: '72px 24px 100px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <span style={{ display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px', color: GOLD, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>
                    Eligibility Check
                </span>
                <h1 style={{ color: 'white', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '14px' }}>Start Your Free Assessment</h1>
                <p style={{ color: '#94a3b8', fontSize: '1.0625rem', lineHeight: 1.7, maxWidth: '500px', margin: '0 auto' }}>
                    Answer 3 short sections and we'll send you a preliminary eligibility assessment within 24 hours.
                </p>
            </div>

            {/* Card — pulled up */}
            <div style={{ maxWidth: '640px', margin: '-60px auto 0', padding: '0 20px', position: 'relative', zIndex: 1 }}>
                <motion.div style={{ background: cardBg, borderRadius: '24px', boxShadow: '0 24px 60px rgba(0,0,0,0.2)', overflow: 'hidden', border: `1px solid ${border}` }}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

                    {isSubmitted ? (
                        <div style={{ padding: '60px 40px', textAlign: 'center' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(212,175,55,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                                <CheckCircle2 size={40} color={GOLD} />
                            </div>
                            <h2 style={{ color: textPrimary, fontSize: '1.875rem', fontWeight: 800, marginBottom: '12px' }}>Assessment Request Received</h2>
                            <p style={{ color: textSecondary, lineHeight: 1.8, marginBottom: '32px', fontSize: '1rem' }}>
                                Thank you, {formData.firstName}. Our technical team is reviewing the details for <strong>{formData.companyName}</strong>. We'll be in touch within 24 hours with your preliminary eligibility report.
                            </p>
                            <Link to="/" style={{ display: 'inline-block', padding: '14px 32px', background: NAVY, color: 'white', borderRadius: '10px', fontWeight: 800, fontSize: '1rem', textDecoration: 'none' }}>Return to Home</Link>
                        </div>
                    ) : (
                        <>
                            {/* Progress bar */}
                            <div style={{ padding: '28px 36px 0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    {stepLabels.map((l, i) => (
                                        <span key={l} style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: i + 1 <= step ? (isDark ? '#93c5fd' : NAVY) : '#94a3b8' }}>{l}</span>
                                    ))}
                                </div>
                                <div style={{ height: '6px', background: isDark ? '#0f172a' : '#f1f5f9', borderRadius: '99px', overflow: 'hidden' }}>
                                    <motion.div style={{ height: '100%', background: `linear-gradient(to right, ${NAVY}, ${GOLD})`, borderRadius: '99px' }}
                                        initial={{ width: '0%' }} animate={{ width: `${progressPct}%` }} transition={{ duration: 0.5 }} />
                                </div>
                                <p style={{ textAlign: 'right', fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px', fontWeight: 600 }}>Step {step} of 3</p>
                            </div>

                            <form onSubmit={handleSubmit} style={{ padding: '8px 36px 36px' }}>
                                <AnimatePresence mode="wait">
                                    {step === 1 && (
                                        <motion.div key="s1" variants={fadeX} initial="hidden" animate="visible" exit="exit">
                                            <h3 style={{ color: textPrimary, fontSize: '1.375rem', fontWeight: 800, margin: '20px 0 24px', paddingBottom: '16px', borderBottom: `1px solid ${border}` }}>About your company</h3>
                                            <div style={{ marginBottom: '18px' }}>
                                                <label style={labelStyle} htmlFor="companyName">Registered Company Name *</label>
                                                <input type="text" id="companyName" name="companyName" required style={inputStyle} placeholder="Acme Tech Ltd" value={formData.companyName} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                            </div>
                                            <div style={{ marginBottom: '18px' }}>
                                                <label style={labelStyle} htmlFor="sector">Primary Industry Sector *</label>
                                                <select id="sector" name="sector" required style={{ ...inputStyle }} value={formData.sector} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border}>
                                                    <option value="" disabled>Select your sector</option>
                                                    {['Software & IT', 'Engineering', 'Manufacturing', 'Construction', 'Pharmaceuticals', 'Energy & Cleantech', 'Food & Beverage', 'Other'].map(s => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            </div>
                                            <div style={{ marginBottom: '24px' }}>
                                                <label style={labelStyle} htmlFor="employees">Number of Employees *</label>
                                                <select id="employees" name="employees" required style={{ ...inputStyle }} value={formData.employees} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border}>
                                                    <option value="" disabled>Select range</option>
                                                    {['1–10', '11–50', '51–250', '250+'].map(s => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            </div>
                                            <button type="button" onClick={nextStep} disabled={!formData.companyName || !formData.sector || !formData.employees}
                                                style={{ width: '100%', padding: '14px', background: NAVY, color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: (!formData.companyName || !formData.sector || !formData.employees) ? 0.5 : 1 }}>
                                                Continue <ChevronRight size={18} />
                                            </button>
                                        </motion.div>
                                    )}

                                    {step === 2 && (
                                        <motion.div key="s2" variants={fadeX} initial="hidden" animate="visible" exit="exit">
                                            <h3 style={{ color: textPrimary, fontSize: '1.375rem', fontWeight: 800, margin: '20px 0 24px', paddingBottom: '16px', borderBottom: `1px solid ${border}` }}>Technical Activities</h3>
                                            <div style={{ background: isDark ? '#1e3a5f' : '#eff6ff', border: `1px solid ${isDark ? '#2d5a8a' : '#bfdbfe'}`, borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '10px', marginBottom: '20px' }}>
                                                <AlertCircle size={18} color="#3b82f6" style={{ flexShrink: 0, marginTop: '2px' }} />
                                                <p style={{ fontSize: '0.875rem', color: isDark ? '#93c5fd' : '#1e40af', lineHeight: 1.7, margin: 0 }}>
                                                    R&D occurs when you attempt to resolve a <strong>technical uncertainty</strong> — a problem where the solution is not readily available to a competent professional.
                                                </p>
                                            </div>
                                            <div style={{ marginBottom: '18px' }}>
                                                <label style={labelStyle} htmlFor="developmentContext">Describe a recent technical challenge *</label>
                                                <textarea id="developmentContext" name="developmentContext" required rows={5} style={{ ...inputStyle, resize: 'vertical' }} placeholder="e.g. We built a custom synchronisation engine because no off-the-shelf solution handled our schema conflicts..." value={formData.developmentContext} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                                                <div>
                                                    <label style={labelStyle} htmlFor="staffCosts">Est. Annual R&D Staff Costs *</label>
                                                    <select id="staffCosts" name="staffCosts" required style={{ ...inputStyle }} value={formData.staffCosts} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border}>
                                                        <option value="" disabled>Select range</option>
                                                        {['Less than £50,000', '£50,000–£150,000', '£150,000–£500,000', 'More than £500,000'].map(s => <option key={s} value={s}>{s}</option>)}
                                                    </select>
                                                </div>
                                                <div>
                                                    <label style={labelStyle} htmlFor="subcontractors">R&D Subcontractors?</label>
                                                    <select id="subcontractors" name="subcontractors" style={{ ...inputStyle }} value={formData.subcontractors} onChange={handleChange}>
                                                        <option value="no">No</option>
                                                        <option value="yes-uk">Yes (UK based)</option>
                                                        <option value="yes-overseas">Yes (Overseas)</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                <button type="button" onClick={prevStep} style={{ padding: '14px 18px', border: `1.5px solid ${border}`, background: 'transparent', color: textPrimary, borderRadius: '10px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ArrowLeft size={18} /></button>
                                                <button type="button" onClick={nextStep} disabled={!formData.developmentContext || !formData.staffCosts}
                                                    style={{ flex: 1, padding: '14px', background: NAVY, color: 'white', border: 'none', borderRadius: '10px', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: (!formData.developmentContext || !formData.staffCosts) ? 0.5 : 1 }}>
                                                    Final Step <ChevronRight size={18} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 3 && (
                                        <motion.div key="s3" variants={fadeX} initial="hidden" animate="visible" exit="exit">
                                            <h3 style={{ color: textPrimary, fontSize: '1.375rem', fontWeight: 800, margin: '20px 0 24px', paddingBottom: '16px', borderBottom: `1px solid ${border}` }}>Where to send your report</h3>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '18px' }}>
                                                <div>
                                                    <label style={labelStyle} htmlFor="firstName">First Name *</label>
                                                    <input type="text" id="firstName" name="firstName" required style={inputStyle} value={formData.firstName} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                                </div>
                                                <div>
                                                    <label style={labelStyle} htmlFor="lastName">Last Name *</label>
                                                    <input type="text" id="lastName" name="lastName" required style={inputStyle} value={formData.lastName} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                                </div>
                                            </div>
                                            <div style={{ marginBottom: '18px' }}>
                                                <label style={labelStyle} htmlFor="from_email">Work Email *</label>
                                                <input type="email" id="from_email" name="from_email" required style={inputStyle} placeholder="you@company.co.uk" value={formData.from_email} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                            </div>
                                            <div style={{ marginBottom: '24px' }}>
                                                <label style={labelStyle} htmlFor="phone">Phone (Optional)</label>
                                                <input type="tel" id="phone" name="phone" style={inputStyle} placeholder="+44 7700 900000" value={formData.phone} onChange={handleChange} onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                            </div>

                                            {error && <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '16px', fontWeight: 600 }}>⚠ {error}</p>}

                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                <button type="button" onClick={prevStep} style={{ padding: '14px 18px', border: `1.5px solid ${border}`, background: 'transparent', color: textPrimary, borderRadius: '10px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ArrowLeft size={18} /></button>
                                                <button type="submit" disabled={isSubmitting || !formData.firstName || !formData.from_email}
                                                    style={{ flex: 1, padding: '14px', background: GOLD, color: NAVY, border: 'none', borderRadius: '10px', fontWeight: 800, fontSize: '1rem', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: (isSubmitting || !formData.firstName || !formData.from_email) ? 0.7 : 1 }}>
                                                    {isSubmitting ? 'Submitting...' : 'Submit for Free Assessment'}
                                                </button>
                                            </div>
                                            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', marginTop: '14px', marginBottom: 0 }}>We'll never share your information with third parties.</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default EligibilityChecker;
