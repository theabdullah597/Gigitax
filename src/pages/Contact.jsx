import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import emailjs from '@emailjs/browser';
import bgImage from '../assets/images/page4.jpg';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

// =============================================
// EMAILJS CONFIGURATION — FILL IN YOUR DETAILS
// =============================================
const EMAILJS_SERVICE_ID =
    "service_n8m3qsa";       // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = "template_jext8j6";     // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY =
    "xy4xm5wGlHYEZ-NkU";        // e.g. 'AbcDef1234567890'
// =============================================

const Contact = () => {
    const { isDark } = useDarkMode();
    const [formData, setFormData] = useState({ from_name: '', from_email: '', company: '', phone: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

    const bg = isDark ? '#0a0f1e' : '#ffffff';
    const sectBg = isDark ? '#0f172a' : '#f8fafc';
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const textPrimary = isDark ? '#f1f5f9' : NAVY;
    const textSecondary = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#e2e8f0';
    const inputBg = isDark ? '#0f172a' : '#ffffff';

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.from_name,
                    from_email: formData.from_email,
                    company: formData.company,
                    phone: formData.phone,
                    message: formData.message,
                    to_name: 'Digitax R&D Consultants',
                    reply_to: formData.from_email,
                },
                EMAILJS_PUBLIC_KEY
            );
            setSubmitStatus('success');
            setFormData({ from_name: '', from_email: '', company: '', phone: '', message: '' });
        } catch (err) {
            console.error('EmailJS error:', err);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '12px 16px', fontSize: '0.9375rem',
        borderRadius: '10px', border: `1px solid ${border}`,
        background: inputBg, color: textPrimary,
        outline: 'none', transition: 'border-color 0.2s',
        boxSizing: 'border-box',
    };

    const labelStyle = { display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: textSecondary, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' };

    const contactItems = [
      {
        icon: <MapPin size={18} color={GOLD} />,
        title: "Address",
        content: "71-75 Shelton Street\nCovent Garden, London\nWC2H 9JQ",
      },
      {
        icon: <Phone size={18} color={GOLD} />,
        title: "Telephone",
        content: "+44 2077 921 6405",
        href: "tel:+4420779216405",
      },
      {
        icon: <Mail size={18} color={GOLD} />,
        title: "Email",
        content: "info@digitaxaccountantsltd.co.uk",
        href: "mailto:info@digitaxaccountantsltd.co.uk",
      },
    ];

    return (
        <div style={{ background: bg }}>
            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0A192F 0%, #112240 100%)', paddingTop: '120px', paddingBottom: '80px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img src={bgImage} alt="" className="hero-bg-img" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
                </div>
                <motion.div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <span style={{ display: 'inline-block', padding: '6px 18px', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '30px', color: GOLD, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
                        Get In Touch
                    </span>
                    <h1 style={{ color: 'white', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '18px', lineHeight: 1.1 }}>Let's Discuss Your R&D Potential</h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.125rem', lineHeight: 1.8 }}>Our specialist team provides a free, no-obligation initial scoping call to assess your eligibility.</p>
                </motion.div>
            </section>

            <section style={{ background: sectBg, padding: '80px 0' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                        {/* Left — Contact Details */}
                        <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
                            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                            {contactItems.map((item, i) => (
                                <div key={i} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '16px', padding: '20px 22px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                                    <div style={{ width: '42px', height: '42px', borderRadius: '11px', background: isDark ? 'rgba(212,175,55,0.08)' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 4px' }}>{item.title}</p>
                                        {item.href
                                            ? <a href={item.href} style={{ color: textPrimary, fontWeight: 600, textDecoration: 'none', fontSize: '0.9375rem' }}>{item.content}</a>
                                            : <p style={{ color: textPrimary, fontWeight: 600, whiteSpace: 'pre-line', margin: 0, fontSize: '0.9375rem' }}>{item.content}</p>}
                                    </div>
                                </div>
                            ))}

                            {/* Quick CTA */}
                            <div style={{ background: 'linear-gradient(145deg, #0A192F, #112240)', borderRadius: '16px', padding: '28px', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', background: 'rgba(212,175,55,0.1)', borderRadius: '50%' }} />
                                <p style={{ fontSize: '0.7rem', fontWeight: 800, color: GOLD, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 8px' }}>Quick Start</p>
                                <h4 style={{ color: 'white', fontWeight: 700, margin: '0 0 10px', fontSize: '1rem' }}>Check eligibility first</h4>
                                <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.7, margin: '0 0 18px' }}>Use our 2-minute checker for a rapid indication.</p>
                                <Link to="/eligibility-checker" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 18px', background: GOLD, color: NAVY, borderRadius: '8px', fontWeight: 800, fontSize: '0.875rem', textDecoration: 'none' }}>
                                    Check Eligibility <ArrowRight size={14} />
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right — Form */}
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                            {submitStatus === 'success' ? (
                                <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '20px', padding: '60px 40px', textAlign: 'center' }}>
                                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                                        <CheckCircle2 size={40} color={GOLD} />
                                    </div>
                                    <h3 style={{ color: textPrimary, fontSize: '1.75rem', fontWeight: 800, marginBottom: '12px' }}>Message Received!</h3>
                                    <p style={{ color: textSecondary, fontSize: '1rem', lineHeight: 1.8, marginBottom: '28px' }}>Thank you for reaching out. Our specialists will contact you within 24 hours.</p>
                                    <button onClick={() => setSubmitStatus(null)} style={{ padding: '12px 24px', border: `1.5px solid ${border}`, background: 'transparent', color: textPrimary, borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.9375rem' }}>Send Another Message</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '20px', padding: '36px', position: 'relative', overflow: 'hidden' }}>
                                    {/* Gold top bar */}
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #0A192F, #D4AF37)' }} />
                                    <h3 style={{ color: textPrimary, fontSize: '1.375rem', fontWeight: 800, marginBottom: '28px' }}>Send us a message</h3>

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                                        <div>
                                            <label style={labelStyle} htmlFor="from_name">Full Name *</label>
                                            <input type="text" id="from_name" name="from_name" required style={inputStyle} placeholder="John Smith" value={formData.from_name} onChange={handleChange}
                                                onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                        </div>
                                        <div>
                                            <label style={labelStyle} htmlFor="from_email">Work Email *</label>
                                            <input type="email" id="from_email" name="from_email" required style={inputStyle} placeholder="john@company.co.uk" value={formData.from_email} onChange={handleChange}
                                                onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                        </div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                                        <div>
                                            <label style={labelStyle} htmlFor="company">Company Name</label>
                                            <input type="text" id="company" name="company" style={inputStyle} placeholder="Acme Ltd" value={formData.company} onChange={handleChange}
                                                onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                        </div>
                                        <div>
                                            <label style={labelStyle} htmlFor="phone">Phone</label>
                                            <input type="tel" id="phone" name="phone" style={inputStyle} placeholder="+44 7700 900000" value={formData.phone} onChange={handleChange}
                                                onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                        </div>
                                    </div>
                                    <div style={{ marginBottom: '24px' }}>
                                        <label style={labelStyle} htmlFor="message">How can we help? *</label>
                                        <textarea id="message" name="message" required rows={5} style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }} placeholder="Tell us about your technical activities..." value={formData.message} onChange={handleChange}
                                            onFocus={e => e.target.style.borderColor = GOLD} onBlur={e => e.target.style.borderColor = border} />
                                    </div>

                                    {submitStatus === 'error' && (
                                        <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '16px', fontWeight: 600 }}>
                                            ⚠ There was an error sending your message. Please try again or email us directly.
                                        </p>
                                    )}

                                    <button type="submit" disabled={isSubmitting} style={{
                                        width: '100%', padding: '14px', background: NAVY, color: 'white',
                                        border: 'none', borderRadius: '10px', fontWeight: 800, fontSize: '1rem',
                                        cursor: isSubmitting ? 'not-allowed' : 'pointer', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center', gap: '8px',
                                        opacity: isSubmitting ? 0.7 : 1, transition: 'all 0.2s',
                                    }}>
                                        {isSubmitting ? 'Sending...' : <><span>Send Message</span><Send size={16} /></>}
                                    </button>
                                    <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', marginTop: '12px', marginBottom: 0 }}>We respond to all enquiries within 24 hours on business days.</p>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
