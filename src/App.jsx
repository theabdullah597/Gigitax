import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { DarkModeProvider } from './context/DarkModeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import RDTaxCredits from './pages/RDTaxCredits';
import EligibilityChecker from './pages/EligibilityChecker';
import OurProcess from './pages/OurProcess';
import Sectors from './pages/Sectors';
import CaseStudies from './pages/CaseStudies';
import Pricing from './pages/Pricing';
import Resources from './pages/Resources';
import About from './pages/About';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  return (
    <DarkModeProvider>
      <Router>
        <ScrollToTop />
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-page)', color: 'var(--text-primary)', transition: 'background 0.35s, color 0.35s' }}>
          <Navbar />
          <main style={{ flex: 1, paddingTop: '100px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/rd-tax-credits" element={<RDTaxCredits />} />
              <Route path="/eligibility-checker" element={<EligibilityChecker />} />
              <Route path="/our-process" element={<OurProcess />} />
              <Route path="/sectors" element={<Sectors />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DarkModeProvider>
  );
}

export default App;
