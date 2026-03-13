import React, { createContext, useContext, useState, useEffect } from 'react';

const DarkModeContext = createContext();

export const useDarkMode = () => {
    const ctx = useContext(DarkModeContext);
    if (!ctx) throw new Error('useDarkMode must be inside DarkModeProvider');
    return ctx;
};

export const DarkModeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(() => {
        try {
            return localStorage.getItem('digitax-dark') === 'true';
        } catch { return false; }
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        try { localStorage.setItem('digitax-dark', isDark); } catch { }
    }, [isDark]);

    const toggle = () => setIsDark(prev => !prev);

    return (
        <DarkModeContext.Provider value={{ isDark, toggle }}>
            {children}
        </DarkModeContext.Provider>
    );
};
