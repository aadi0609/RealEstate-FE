import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SearchDropdown = ({ icon, label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex-1 w-full relative">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center px-6 py-3 cursor-pointer hover:bg-gray-50 transition-colors h-full"
      >
        <div className="shrink-0 mr-3 text-[#91711B]">
          {icon}
        </div>
        <div className="text-left flex-1 min-w-0">
          <p className="text-[10px] text-gray-400 uppercase font-black tracking-wider mb-0.5">{label}</p>
          <p className="text-[#1A1A1A] font-bold text-sm truncate">{value}</p>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-2xl py-2 z-20 max-h-64 overflow-y-auto"
            >
              {options.map((option) => (
                <div
                  key={option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`px-6 py-3 text-sm font-medium hover:bg-[#F9F7F0] hover:text-[#91711B] cursor-pointer transition-colors ${
                    value === option ? 'text-[#91711B] bg-[#F9F7F0]' : 'text-[#1A1A1A]'
                  }`}
                >
                  {option}
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchDropdown;
