import { useNavigate } from 'react-router-dom';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-12 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-[#91711B] to-[#b8953a] rounded-[48px] p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="relative z-10 text-center md:text-left mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get Free site Visit & Consultation</h2>
            <p className="text-white/80 max-w-lg">
              Book your private tour and expert consultation today. Our team is ready to help you find your dream home.
            </p>
          </div>
          <button 
            onClick={() => navigate('/enquiry')}
            className="relative z-10 bg-white text-[#91711B] px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform"
          >
            Contact Agent
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
