import { Users, Trophy, Briefcase, Award } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    { val: '50+', label: 'Satisfied Customer', icon: <Users className="w-8 h-8"/> },
    { val: '7k', label: 'Satisfied Customer', icon: <Trophy className="w-8 h-8"/>, accent: true },
    { val: '10+', label: 'Years Of Experience', icon: <Briefcase className="w-8 h-8"/> },
    { val: '47+', label: 'Project Delivered', icon: <Award className="w-8 h-8"/> },
  ];

  return (
    <section className="py-24 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-[#1A1A1A] mb-8 leading-tight">
              Your Trusted Real Estate Advisors
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div 
                  key={i} 
                  className={`p-10 rounded-[32px] flex flex-col items-center justify-center text-center transition-all ${
                    stat.accent ? 'bg-[#91711B] text-white' : 'bg-white text-[#1A1A1A] shadow-sm'
                  }`}
                >
                  <p className="text-4xl font-black mb-2">{stat.val}</p>
                  <p className={`text-xs uppercase tracking-widest font-bold ${stat.accent ? 'text-white/80' : 'text-gray-400'}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 w-full h-[500px] rounded-[40px] overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1000" 
              alt="Advisor" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#91711B]/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
