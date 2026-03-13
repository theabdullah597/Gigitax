import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck, Calculator, Search, Send } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';

const GOLD = '#D4AF37';
const NAVY = '#0A192F';

const points = [
    { icon: <ShieldCheck size={16} />, text: 'HMRC Additional Information Form compliant' },
    { icon: <Search size={16} />, text: 'Technical uncertainty properly documented' },
    { icon: <Calculator size={16} />, text: 'Structured cost methodology applied' },
    { icon: <FileCheck size={16} />, text: 'No inflated or speculative claims' },
    // { icon: <Send size={16} />, text: 'Enquiry support included as standard' },
];

const TrustBar = () => {
    const { isDark } = useDarkMode();
    const bg = isDark ? '#0f172a' : '#f8fafc';
    const border = isDark ? '#1e293b' : '#e2e8f0';
    const textColor = isDark ? '#94a3b8' : '#475569';

    return (
        <div style={{ background: bg, borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}`, padding: '20px 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-start', gap: '8px 28px' }}>
                {points.map((pt, i) => (
                    <motion.div key={i}
                        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            color: textColor,
                            textAlign: 'left'
                        }}>
                        <span style={{ width: '24px', height: '24px', borderRadius: '8px', background: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(10,25,47,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: GOLD, flexShrink: 0 }}>
                            {pt.icon}
                        </span>
                        {pt.text}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default TrustBar;
