import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-white">
      <div className="flex flex-col lg:flex-row min-h-[300px]">
        {/* Left Side: Logo (White) */}
        <div 
          className="lg:w-1/4 bg-white flex items-center justify-center p-12 py-16 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 bg-[#2C3E50] rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
              <div className="relative">
                <Home className="text-white w-8 h-8" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#91711B] clip-path-home flex items-center justify-center">
                   <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tight text-[#2C3E50] leading-none">REAL</span>
                <span className="text-4xl font-extralight tracking-[0.1em] text-[#91711B] leading-none mt-1">ESTATE</span>
              </div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1 font-medium">Tagline Goes Here</span>
            </div>
          </div>
        </div>

        {/* Right Side: Links & Contact (Colored) */}
        <div className="lg:w-3/4 bg-[#725C13] text-white p-12 py-16 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-xl mb-6">Quick Links</h4>
              <ul className="space-y-4 text-left">
                <li><button onClick={() => navigate('/')} className="hover:text-white/70 transition-colors cursor-pointer">Home</button></li>
                <li><button onClick={() => navigate('/')} className="hover:text-white/70 transition-colors cursor-pointer">Listing</button></li>
                <li><button onClick={() => navigate('/')} className="hover:text-white/70 transition-colors cursor-pointer">Agent</button></li>
                <li><button onClick={() => navigate('/enquiry')} className="hover:text-white/70 transition-colors cursor-pointer">Contact Us</button></li>
              </ul>
            </div>

            {/* Contact Mumbai */}
            <div className="text-left">
              <h4 className="font-bold text-xl mb-6">Contact Us</h4>
              <div className="space-y-4">
                <p className="font-medium">Mumbai</p>
                <p className="text-white/90">+91 1245243354</p>
                <p className="text-white/90">Realestate@Gmail.Com</p>
              </div>
            </div>

            {/* Contact Pune */}
            <div className="text-left">
              <h4 className="font-bold text-xl mb-6">Contact Us</h4>
              <div className="space-y-4">
                <p className="font-medium">Pune</p>
                <p className="text-white/90">+91 1245243354</p>
                <p className="text-white/90">Realestate@Gmail.Com</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 text-center">
            <p className="text-white/80 text-xs">All Rights Are Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
