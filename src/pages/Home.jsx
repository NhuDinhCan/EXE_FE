import React from 'react';
import Hero         from '../components/Home/Hero';
import Stats        from '../components/Home/Stats';
import Features     from '../components/Home/Features';
import HowItWorks   from '../components/Home/HowItWorks';
import Testimonials from '../components/Home/Testimonials';
import CTASection   from '../components/Home/CTASection';

const Home = () => (
  <>
    <Hero />
    <Stats />
    <Features />
    <HowItWorks />
    <Testimonials />
    <CTASection />
  </>
);

export default Home;