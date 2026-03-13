import React from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import ServiceCards from '../components/ServiceCards';
import ProcessSteps from '../components/ProcessSteps';
import IndustryCards from '../components/IndustryCards';
import WhyDigitax from '../components/WhyDigitax';
import CaseStudyCards from '../components/CaseStudyCards';
import PricingCards from '../components/PricingCards';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <TrustBar />
            <ServiceCards />
            <ProcessSteps />
            <IndustryCards />
            <WhyDigitax />
            <CaseStudyCards />
            <PricingCards />
            <FAQAccordion />
            <CTASection />
        </div>
    );
};

export default Home;
