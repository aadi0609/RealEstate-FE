import { useState } from 'react';
import { MapPin, Home, DollarSign, Search } from 'lucide-react';
import { motion } from 'motion/react';
import SearchDropdown from './SearchDropdown';

const Hero = () => {
  const [location, setLocation] = useState('Mumbai, MH');
  const [propertyType, setPropertyType] = useState('Luxury Villa');
  const [priceRange, setPriceRange] = useState('₹1Cr - ₹5Cr');

  const locations = ['Mumbai, MH', 'Pune, MH', 'Delhi, NCR', 'Bangalore, KA', 'Hyderabad, TS', 'Chennai, TN', 'Goa'];
  const propertyTypes = ['Luxury Villa', 'Modern Apartment', 'Penthouse', 'Row House', 'Duplex', 'Plots & Land', 'Commercial Space'];
  const priceRanges = ['₹50L - ₹1Cr', '₹1Cr - ₹5Cr', '₹5Cr - ₹10Cr', '₹10Cr - ₹20Cr', '₹20Cr+'];

  return (
    <section className="relative h-[85vh] min-h-[650px] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-x-4 bottom-0 top-24 rounded-[32px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury House" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.3em] mb-4 font-bold"
        >
          the best way to
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 max-w-3xl mx-auto leading-[1.1]"
        >
          Find Your Perfect Home
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-200 mb-12 max-w-xl mx-auto"
        >
          Explore the best properties that match your lifestyle in the most exclusive neighborhoods.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-5xl mx-auto bg-white/95 backdrop-blur-md p-2 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-stretch gap-0 border border-white/20"
        >
          <SearchDropdown 
            icon={<MapPin className="w-5 h-5" />}
            label="Location"
            options={locations}
            value={location}
            onChange={setLocation}
          />
          <div className="hidden md:block w-px bg-gray-100 my-4" />
          <SearchDropdown 
            icon={<Home className="w-5 h-5" />}
            label="Property Type"
            options={propertyTypes}
            value={propertyType}
            onChange={setPropertyType}
          />
          <div className="hidden md:block w-px bg-gray-100 my-4" />
          <SearchDropdown 
            icon={<DollarSign className="w-5 h-5" />}
            label="Price Range"
            options={priceRanges}
            value={priceRange}
            onChange={setPriceRange}
          />

          <div className="p-1 md:p-0 flex items-center">
            <button className="w-full md:w-auto bg-[#91711B] text-white px-10 py-5 rounded-xl md:rounded-full font-bold flex items-center justify-center gap-3 hover:bg-[#7a5f16] transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#91711B]/30">
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
