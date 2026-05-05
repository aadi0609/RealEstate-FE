import { DollarSign, ShieldCheck, Zap, Award } from 'lucide-react';

const Services = () => {
  const services = [
    { title: 'Affordable Property Rates', desc: 'We target high-value, low-tax areas to minimize your monthly carry costs.', icon: <DollarSign /> },
    { title: 'Guaranteed Quality Homes', desc: 'Every home is expert vetted and backed by a comprehensive structural warranty.', icon: <ShieldCheck /> },
    { title: 'Fast And Easy Process', desc: 'Our streamlined digital workflow ensures a quick, stress-free path to ownership.', icon: <Zap /> },
    { title: 'Property Insurance', desc: 'We offer tailored coverage plans to provide total protection for your investment.', icon: <Award /> },
  ];

  return (
    <section className="py-24 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-16">See How we can Help you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] flex items-start gap-6 text-left hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-[#F9F7F0] rounded-2xl flex items-center justify-center text-[#91711B] shrink-0 group-hover:bg-[#91711B] group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-[#1A1A1A]">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
