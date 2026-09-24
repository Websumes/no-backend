import React from 'react';
import Navbar from '../components/layout/navbar';
import { HeroSection, BlackHappyBar } from './homepage/heroSection';
import GraphSection from './homepage/graphSection';
import FeaturesSection from './homepage/usecaseSection';
import AdSection from './homepage/workSection';
import Footer from '../components/layout/footer';
import Seo from '../components/common/Seo';
import { useDarkMode } from '../context/DarkModeContext';

const PublicHomePage = () => {
  const { darkMode } = useDarkMode();

  return (
    <div>
      <Seo path="/" />
      <Navbar />
      <HeroSection />
      <BlackHappyBar />
      <GraphSection id="how-it-works" />
      <FeaturesSection id="usecases" />
      <AdSection darkMode={darkMode} />
      <Footer />
    </div>
  );
};

export default PublicHomePage;

