import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import logo from '../assets/images/logo.png';

const NAVY = '#0A192F';
const GOLD = '#D4AF37';

const primaryLinks = [
    { name: 'Home', path: '/' },
    { name: 'R&D Tax Credits', path: '/rd-tax-credits' },
    { name: 'Our Process', path: '/our-process' },
    { name: 'Pricing', path: '/pricing' },
];

const moreLinks = [
    { name: 'Sectors', path: '/sectors' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
];

const allLinks = [...primaryLinks, ...moreLinks];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const { isDark, toggle } = useDarkMode();
    const location = useLocation();

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const fn = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    useEffect(() => {
        setIsMobileOpen(false);
        setIsMoreOpen(false);
    }, [location.pathname]);

    // Update window width for responsive checks
    useEffect(() => {
        const fn = () => {
            setWindowWidth(window.innerWidth);
            if (window.innerWidth >= 1024) setIsMobileOpen(false);
        };
        window.addEventListener('resize', fn);
        return () => window.removeEventListener('resize', fn);
    }, []);

    const isActive = (path) => location.pathname === path;

    const navBg = isDark
        ? `rgba(10, 15, 30, ${isScrolled ? '0.98' : '0.95'})`
        : `rgba(255, 255, 255, ${isScrolled ? '0.98' : '0.97'})`;

    const textColor = isDark ? '#cbd5e1' : '#475569';
    const activeTextColor = isDark ? '#93c5fd' : NAVY;
    const cardBg = isDark ? '#1e293b' : 'white';
    const borderCol = isDark ? '#1e293b' : '#e2e8f0';

    const navLinkStyle = (active) => ({
        display: 'inline-flex',
        alignItems: 'center',
        padding: '7px 13px',
        fontSize: '0.8625rem',
        fontWeight: 600,
        color: active ? activeTextColor : textColor,
        background: active ? (isDark ? 'rgba(147,197,253,0.1)' : '#f1f5f9') : 'transparent',
        borderRadius: '8px',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        transition: 'all 0.15s ease',
        cursor: 'pointer',
        border: 'none',
    });

    return (
        <>
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
                height: '100px',
                background: navBg,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderBottom: `1px solid ${borderCol}`,
                boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.3s ease',
                display: 'flex', alignItems: 'center',
            }}>
                <div style={{
                    maxWidth: '1280px', margin: '0 auto', padding: '0 20px',
                    width: '100%', height: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px',
                }}>
                    {/* Logo — only the image, no text */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, textDecoration: 'none' }}>
                        <img
                            src={logo}
                            alt="Digitax R&D Consultants"
                            style={{ height: '60px', width: 'auto', objectFit: 'contain', maxWidth: '220px' }}
                        />
                    </Link>

                    {/* Desktop Nav Links */}
                    {windowWidth >= 1024 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1, justifyContent: 'center' }}>
                            {primaryLinks.map(link => (
                                <Link key={link.name} to={link.path}
                                    style={navLinkStyle(isActive(link.path))}
                                    onMouseEnter={e => { if (!isActive(link.path)) { e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc'; e.currentTarget.style.color = activeTextColor; } }}
                                    onMouseLeave={e => { if (!isActive(link.path)) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = textColor; } }}>
                                    {link.name}
                                </Link>
                            ))}

                            {/* More Dropdown */}
                            <div style={{ position: 'relative' }}>
                                <button
                                    onMouseEnter={() => setIsMoreOpen(true)}
                                    onMouseLeave={() => setIsMoreOpen(false)}
                                    onClick={() => setIsMoreOpen(v => !v)}
                                    style={{ ...navLinkStyle(moreLinks.some(l => isActive(l.path))), display: 'inline-flex', gap: '4px' }}>
                                    More
                                    <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: isMoreOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                                </button>
                                <AnimatePresence>
                                    {isMoreOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                                            transition={{ duration: 0.15 }}
                                            onMouseEnter={() => setIsMoreOpen(true)}
                                            onMouseLeave={() => setIsMoreOpen(false)}
                                            style={{
                                                position: 'absolute', top: 'calc(100% + 4px)', left: 0,
                                                minWidth: '180px', background: cardBg, borderRadius: '14px',
                                                boxShadow: '0 12px 40px rgba(0,0,0,0.15)', border: `1px solid ${borderCol}`,
                                                padding: '8px 6px', zIndex: 500,
                                            }}>
                                            {moreLinks.map(link => (
                                                <Link key={link.name} to={link.path}
                                                    style={{
                                                        display: 'block', padding: '10px 14px', fontSize: '0.875rem',
                                                        fontWeight: 600, textDecoration: 'none', borderRadius: '8px',
                                                        color: isActive(link.path) ? activeTextColor : textColor,
                                                        background: isActive(link.path) ? (isDark ? 'rgba(147,197,253,0.1)' : '#f1f5f9') : 'transparent',
                                                        transition: 'all 0.15s',
                                                    }}
                                                    onMouseEnter={e => { e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.07)' : '#f8fafc'; e.currentTarget.style.color = activeTextColor; }}
                                                    onMouseLeave={e => { e.currentTarget.style.background = isActive(link.path) ? (isDark ? 'rgba(147,197,253,0.1)' : '#f1f5f9') : 'transparent'; e.currentTarget.style.color = isActive(link.path) ? activeTextColor : textColor; }}>
                                                    {link.name}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    )}

                    {/* Right Actions - Desktop */}
                    {windowWidth >= 1024 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                            {/* Dark Mode Toggle */}
                            <button onClick={toggle}
                                style={{
                                    width: '38px', height: '38px', borderRadius: '10px',
                                    border: `1px solid ${borderCol}`,
                                    background: isDark ? '#1e293b' : '#f8fafc',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                }}
                                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = borderCol; }}>
                                {isDark ? <Sun size={16} color={GOLD} /> : <Moon size={16} color={NAVY} />}
                            </button>

                            <Link to="/eligibility-checker"
                                style={{
                                    padding: '9px 16px', fontSize: '0.8125rem', fontWeight: 700,
                                    color: isDark ? '#93c5fd' : NAVY,
                                    border: `1.5px solid ${isDark ? '#334155' : NAVY}`,
                                    borderRadius: '8px', textDecoration: 'none', whiteSpace: 'nowrap',
                                    transition: 'all 0.2s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = isDark ? '#1e293b' : NAVY; e.currentTarget.style.color = 'white'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = isDark ? '#93c5fd' : NAVY; }}>
                                Check Eligibility
                            </Link>
                            <Link to="/contact"
                                style={{
                                    padding: '9px 18px', fontSize: '0.8125rem', fontWeight: 700,
                                    color: 'white', background: NAVY, borderRadius: '8px',
                                    textDecoration: 'none', whiteSpace: 'nowrap',
                                    border: `1.5px solid ${NAVY}`, transition: 'all 0.2s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#112240'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = NAVY; }}>
                                Book a Call
                            </Link>
                        </div>
                    )}

                    {/* Mobile buttons */}
                    {windowWidth < 1024 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <button onClick={toggle}
                                style={{ width: '38px', height: '38px', borderRadius: '8px', border: `1px solid ${borderCol}`, background: isDark ? '#1e293b' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                {isDark ? <Sun size={16} color={GOLD} /> : <Moon size={16} color={NAVY} />}
                            </button>
                            <button onClick={() => setIsMobileOpen(v => !v)}
                                style={{ width: '38px', height: '38px', borderRadius: '8px', border: `1px solid ${borderCol}`, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: isDark ? '#cbd5e1' : NAVY }}>
                                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        style={{
                            position: 'fixed', top: '100px', left: 0, right: 0, zIndex: 999,
                            background: isDark ? '#0a0f1e' : 'white',
                            borderBottom: `1px solid ${borderCol}`,
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            overflowY: 'auto',
                            maxHeight: 'calc(100vh - 100px)',
                        }}>
                        <div style={{ padding: '24px 20px', maxWidth: '1280px', margin: '0 auto' }}>
                            {allLinks.map(link => (
                                <Link key={link.name} to={link.path}
                                    style={{
                                        display: 'block', padding: '12px 14px', marginBottom: '4px',
                                        fontSize: '1rem', fontWeight: 600, borderRadius: '10px',
                                        textDecoration: 'none', transition: 'all 0.15s',
                                        color: isActive(link.path) ? 'white' : textColor,
                                        background: isActive(link.path) ? NAVY : 'transparent',
                                    }}>
                                    {link.name}
                                </Link>
                            ))}
                            <div style={{ borderTop: `1px solid ${borderCol}`, marginTop: '12px', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <Link to="/eligibility-checker"
                                    style={{ display: 'block', textAlign: 'center', padding: '13px', border: `1.5px solid ${NAVY}`, borderRadius: '10px', color: isDark ? '#93c5fd' : NAVY, fontWeight: 700, textDecoration: 'none', fontSize: '0.9375rem' }}>
                                    Check Eligibility
                                </Link>
                                <Link to="/contact"
                                    style={{ display: 'block', textAlign: 'center', padding: '13px', background: NAVY, borderRadius: '10px', color: 'white', fontWeight: 700, textDecoration: 'none', fontSize: '0.9375rem' }}>
                                    Book a Call
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
