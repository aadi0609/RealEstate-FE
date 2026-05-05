import { motion } from 'motion/react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import StatsSection from '../components/StatsSection';
import Services from '../components/Services';
import FeaturedListings from '../components/FeaturedListings';
import Agents from '../components/Agents';
import CTASection from '../components/CTASection';

const LandingPage = () => {
  return (
    <motion.div
      key="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Hero />
      <Categories />
      <StatsSection />
      <Services />
      <FeaturedListings />
      <Agents />
      <CTASection />
    </motion.div>
  );
};

export default LandingPage;
