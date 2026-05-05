import { useState } from 'react';
import { Home, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link 
            to="/"
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative w-10 h-10 bg-[#91711B] rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <Home className="text-white w-6 h-6" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full border-2 border-[#91711B]" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#1A1A1A]">REAL</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#91711B] -mt-1 font-semibold">Estate</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-[#1A1A1A] hover:text-[#91711B] transition-colors">Home</Link>
            <a href="#" className="text-sm font-medium text-[#1A1A1A] hover:text-[#91711B] transition-colors">Listings</a>
            <a href="#" className="text-sm font-medium text-[#1A1A1A] hover:text-[#91711B] transition-colors">Agents</a>
            <a href="#" className="text-sm font-medium text-[#1A1A1A] hover:text-[#91711B] transition-colors">Contact</a>
            <a href="#" className="text-sm font-medium text-[#1A1A1A] hover:text-[#91711B] transition-colors">About</a>
            <button 
              onClick={() => navigate('/enquiry')}
              className="bg-[#91711B] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#7a5f16] transition-all shadow-lg shadow-[#91711B]/20"
            >
              Enquiry
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-[#1A1A1A]">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 flex flex-col gap-4"
          >
            <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-medium py-2 border-b border-gray-50">Home</Link>
            <a href="#" className="text-lg font-medium py-2 border-b border-gray-50">Listings</a>
            <a href="#" className="text-lg font-medium py-2 border-b border-gray-50">Agents</a>
            <a href="#" className="text-lg font-medium py-2 border-b border-gray-50">Contact</a>
            <a href="#" className="text-lg font-medium py-2 border-b border-gray-50">About</a>
            <button 
              onClick={() => { navigate('/enquiry'); setIsOpen(false); }}
              className="w-full bg-[#91711B] text-white py-3 rounded-xl font-bold mt-2"
            >
              Enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
